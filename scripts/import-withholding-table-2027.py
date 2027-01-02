#!/usr/bin/env python3
"""
Reproduceerbare import van de witte maandloontabel 2027 (Nederland, Standaard).

Bron (officieel):
  https://download.belastingdienst.nl/belastingdienst/dl/rekenhulpen/loonheffing/2027/v01/pdf/wit_mnd_nl_std_20270101.pdf

De tabel wordt machine-leesbaar geïmporteerd uit de officiële pdf (69 pagina's)
met PyMuPDF (fitz). Alleen de kolommen 'Jonger dan de AOW-leeftijd' worden
geïmporteerd: loonheffing zonder loonheffingskorting, loonheffing met
loonheffingskorting en verrekende arbeidskorting. Waarden worden opgeslagen in
gehele centen.

Verwachte dataset (onafhankelijk van de import gecontroleerd):
  - Eerste tabelloon: € 4,50 (450 cent)
  - Laatste tabelloon: € 11.407,50 (1.140.750 cent)
  - Stapgrootte: € 4,50 (450 cent)
  - Totaal: 2.535 tabelrijen

Gebruik:
  python3 scripts/import-withholding-table-2027.py <pad-naar-pdf> [pad-naar-uitvoer.yml]

Zonder uitvoerpad schrijft het script naar stdout. Het script faalt (exit 1)
wanneer de import onvolledig is (verkeerd aantal rijen, gaten of dubbele rijen).

Vereisten:
  pip install pymupdf
"""

import hashlib
import json
import sys
from collections import Counter


# Kolombreedtes in pdf-punten (afgeleid van de verticale rasterlijnen van de tabel).
COLS = [
    ("tabelloon", 55.81, 116.65),
    ("zonder_lhk", 116.65, 177.48),
    ("met_lhk", 177.48, 238.31),
    ("verrekende_arbeidskorting", 238.31, 299.14),
]

EXPECTED_ROWS = 2535
EXPECTED_FIRST = (450, 158, 0, 0)
EXPECTED_LAST = (1140750, 480200, 480200, 0)
STEP_CENTS = 450


def parse_num(text: str):
    t = text.strip().replace(" ", "").replace("\u00a0", "")
    neg = t.startswith("-")
    t = t.lstrip("-").lstrip("+")
    t = t.replace(".", "").replace(",", ".")
    try:
        value = float(t)
    except ValueError:
        return None
    return -value if neg else value


def to_cents(value) -> int:
    return int(round(value * 100))


def extract_rows(pdf_path: str):
    import fitz  # PyMuPDF

    doc = fitz.open(pdf_path)
    if doc.page_count != 69:
        raise SystemExit(f"Onverwacht aantal pagina's: {doc.page_count} (verwacht 69)")

    rows = []
    for page_no in range(69):
        page = doc[page_no]
        words = page.get_text("words")
        data = [w for w in words if 90 < w[1] < 560 and 50 < w[0] < 300]
        by_row = {}
        for w in data:
            by_row.setdefault(round(w[1], 1), []).append(w)

        for y in sorted(by_row):
            record = {}
            for cname, lo, hi in COLS:
                cands = [w for w in by_row[y] if lo < w[0] < hi]
                if not cands:
                    record[cname] = None
                    continue
                cands.sort(key=lambda w: w[0])
                record[cname] = parse_num(cands[-1][4])
            if record["tabelloon"] is not None:
                rows.append(
                    [
                        to_cents(record["tabelloon"]),
                        to_cents(record["zonder_lhk"]),
                        to_cents(record["met_lhk"]),
                        to_cents(record["verrekende_arbeidskorting"]),
                    ]
                )

    doc.close()
    return rows


def validate(rows):
    loons = [r[0] for r in rows]
    if len(rows) != EXPECTED_ROWS:
        raise SystemExit(f"Onvolledige import: {len(rows)} rijen (verwacht {EXPECTED_ROWS})")
    if rows[0] != list(EXPECTED_FIRST):
        raise SystemExit(f"Eerste rij onjuist: {rows[0]} (verwacht {list(EXPECTED_FIRST)})")
    if rows[-1] != list(EXPECTED_LAST):
        raise SystemExit(f"Laatste rij onjuist: {rows[-1]} (verwacht {list(EXPECTED_LAST)})")
    if len(set(loons)) != len(loons):
        raise SystemExit("Dubbele tabellonen aangetroffen")
    for i in range(1, len(loons)):
        if loons[i] - loons[i - 1] != STEP_CENTS:
            raise SystemExit(f"Stapgrootte afwijking tussen {loons[i-1]} en {loons[i]}")
    for r in rows:
        if r[1] < r[2]:
            raise SystemExit(f"zonder LHK lager dan met LHK bij tabelloon {r[0]}")
        if r[3] < 0:
            raise SystemExit(f"Negatieve arbeidskorting bij tabelloon {r[0]}")


def build_yaml(rows, source_sha256: str) -> str:
    table_sha256 = hashlib.sha256(json.dumps(rows, separators=(",", ":")).encode()).hexdigest()

    lines = [
        "id: nl.payroll.withholding.monthly.2027",
        "",
        "type: payroll_withholding",
        "",
        "country: NL",
        "",
        "locale: nl-NL",
        "",
        "title:",
        "  nl-NL: Loonheffing per maand 2027 — witte maandloontabel",
        "",
        "description:",
        "  nl-NL: Witte maandloontabel loonbelasting/premie volksverzekeringen 2027 (Nederland, Standaard) voor werknemers jonger dan de AOW-leeftijd.",
        "",
        "status: active",
        "",
        "effective_from: '2027-01-01'",
        "",
        "effective_until: null",
        "",
        "authority:",
        "  level: official",
        "  last_review: '2027-01-01'",
        "  name: Belastingdienst",
        "",
        "sources:",
        "  - label: Witte maandloontabel 2027 (pdf)",
        "    url: https://download.belastingdienst.nl/belastingdienst/dl/rekenhulpen/loonheffing/2027/v01/pdf/wit_mnd_nl_std_20270101.pdf",
        "    authority_level: official",
        "    domain: belastingdienst.nl",
        "    last_verified: '2027-01-01'",
        "  - label: Rekenvoorschriften geautomatiseerde loonadministratie",
        "    url: https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/rekenvoorschriften-voor-de-geautomatiseerde-loonadministratie",
        "    authority_level: official",
        "    domain: belastingdienst.nl",
        "    last_verified: '2027-01-01'",
        "  - label: Belastingdienst — Hulpmiddel loonbelastingtabellen",
        "    url: https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/hulpmiddel-loonbelastingtabellen",
        "    authority_level: official",
        "    domain: belastingdienst.nl",
        "    last_verified: '2027-01-01'",
        "",
        "relationships:",
        "  - relation: used_by",
        "    target: calculator.loonheffing-2027",
        "    description: Gebruikt door de Loonheffing 2027 calculator.",
        "",
        "used_by:",
        "  - calculator.loonheffing-2027",
        "",
        "version: '2027-01-01'",
        "",
        "tags:",
        "  - payroll",
        "  - withholding",
        "  - loonheffing",
        "  - witte_maandloontabel",
        "  - '2027'",
        "  - netherlands",
        "  - engine_parameters",
        "",
        "notes:",
        "  nl-NL: >",
        "    Witte maandloontabel 2027 (Nederland, Standaard), kolommen 'Jonger dan de AOW-leeftijd':",
        "    loonheffing zonder loonheffingskorting, loonheffing met loonheffingskorting en",
        "    verrekende arbeidskorting. De tabel telt 2.535 tabellonen van € 4,50 tot € 11.407,50",
        "    in stappen van € 4,50. Het fiscale maandloon wordt naar beneden afgerond op een",
        "    veelvoud van € 4,50. Onder het laagste tabelloon van € 4,50 is de inhouding nihil.",
        "    Boven het hoogste tabelloon van € 11.407,50 geldt het tarief van de hoogste schijf",
        "    (49,50%) over het verschil, afgerond op centen in het voordeel van de werknemer.",
        "    AOW-situaties en de alleenstaandeouderenkorting zijn bewust niet opgenomen. De tabel",
        "    is machine-leesbaar geïmporteerd uit de officiële pdf (69 pagina's) en wordt in de",
        "    testen op volledigheid gecontroleerd (2.535 rijen, eerste en laatste rij, geen gaten).",
        "",
        "data:",
        "  currency: EUR",
        "  period: month",
        "  step_cents: 450",
        "  min_loon_cents: 450",
        "  max_loon_cents: 1140750",
        "  highest_bracket_rate: 0.495",
        f"  source_sha256: {source_sha256}",
        f"  table_sha256: {table_sha256}",
        "  table_cents:",
    ]
    for r in rows:
        lines.append(f"    - [{r[0]}, {r[1]}, {r[2]}, {r[3]}]")
    lines.append("")
    return "\n".join(lines)


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    pdf_path = sys.argv[1]
    out_path = sys.argv[2] if len(sys.argv) > 2 else None

    source_sha256 = hashlib.sha256(open(pdf_path, "rb").read()).hexdigest()
    rows = extract_rows(pdf_path)
    validate(rows)

    yaml = build_yaml(rows, source_sha256)
    if out_path:
        open(out_path, "w").write(yaml)
        print(f"✅ {len(rows)} rijen geschreven naar {out_path}")
    else:
        sys.stdout.write(yaml)


if __name__ == "__main__":
    main()
