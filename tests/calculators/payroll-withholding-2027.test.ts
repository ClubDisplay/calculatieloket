import { describe, expect, it } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import { generatedLargeData } from "../../src/lib/knowledge/generated-large-data";
import {
  calculatePayrollWithholding2027,
  type PayrollWithholding2027Input,
} from "../../src/lib/calculators/payroll-withholding";

/**
 * Haalt de witte maandloontabel op uit de apart gegenereerde large-data module
 * (via de `table_ref`-verwijzing van het Knowledge Object), zodat de test
 * exact dezelfde databron valideert als de engine gebruikt.
 */
function getWithholdingTable(): number[][] {
  const obj = resolveRule({
    type: "payroll_withholding",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.payroll.withholding.monthly.2027",
  });
  const ref = (obj?.data?.table_ref ?? obj?.id) as string;
  const table = generatedLargeData[ref] as number[][] | undefined;
  if (!Array.isArray(table)) throw new Error("Witte maandloontabel niet gevonden in generated-large-data");
  return table;
}

/**
 * Onafhankelijke testfixtures voor loonheffing per maand 2027.
 *
 * De verwachtingswaarden zijn afkomstig uit de officiële witte maandloontabel
 * 2027 (Nederland, Standaard), kolommen 'Jonger dan de AOW-leeftijd':
 * loonheffing zonder loonheffingskorting, loonheffing met loonheffingskorting
 * en verrekende arbeidskorting.
 */
function base(overrides: Partial<PayrollWithholding2027Input> = {}): PayrollWithholding2027Input {
  return {
    fiscalMonthlyWage: 3001.5,
    applyLoonheffingskorting: true,
    ...overrides,
  };
}

describe("Loonheffing 2027 — witte maandloontabel", () => {
  it("loads the 2027 parameters from the Knowledge Layer via the Rule Resolver", () => {
    const obj = resolveRule({
      type: "payroll_withholding",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.payroll.withholding.monthly.2027",
    });
    expect(obj).toBeDefined();
    expect(obj?.id).toBe("nl.payroll.withholding.monthly.2027");
    expect(obj?.data.step_cents).toBe(450);
    expect(obj?.data.min_loon_cents).toBe(450);
    expect(obj?.data.max_loon_cents).toBe(1140750);
    expect(obj?.data.highest_bracket_rate).toBe(0.495);
    // De grote tabel wordt apart gegenereerd en via table_ref ontsloten.
    expect(obj?.data.table_ref).toBe("nl.payroll.withholding.monthly.2027");
    expect(obj?.data.table_cents).toBeUndefined();
  });

  describe("structurele tabelvalidatie (blokkeert onvolledige import)", () => {
    it("bevat exact 2.535 tabelrijen", () => {
      expect(getWithholdingTable()).toHaveLength(2535);
    });

    it("start bij tabelloon € 4,50 (zonder € 1,58, met € 0,00)", () => {
      expect(getWithholdingTable()[0]).toEqual([450, 158, 0, 0]);
    });

    it("eindigt bij tabelloon € 11.407,50 (zonder/met € 4.802,00)", () => {
      const rows = getWithholdingTable();
      expect(rows[rows.length - 1]).toEqual([1140750, 480200, 480200, 0]);
    });

    it("heeft een uniforme stapgrootte van € 4,50 zonder gaten of dubbele rijen", () => {
      const rows = getWithholdingTable();
      const loons = rows.map((row) => row[0]);
      // geen dubbele tabellonen
      expect(new Set(loons).size).toBe(2535);
      // elke volgende tabelloon is precies € 4,50 hoger
      for (let i = 1; i < loons.length; i++) {
        expect(loons[i] - loons[i - 1]).toBe(450);
      }
    });

    it("zonder LHK is nooit lager dan met LHK en arbeidskorting is nooit negatief", () => {
      const rows = getWithholdingTable();
      for (const row of rows) {
        expect(row[1]).toBeGreaterThanOrEqual(row[2]);
        expect(row[3]).toBeGreaterThanOrEqual(0);
      }
    });
  });

  describe("officiële tabelwaarde", () => {
    it("tabelloon € 3.001,50 -> zonder € 1.075,67, met € 374,58, arbeidskorting € 464,33", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 3001.5 }));
      expect(r.assessable).toBe(true);
      expect(r.usedTabelloon).toBe(3001.5);
      expect(r.loonheffingZonderLhk).toBe(1075.67);
      expect(r.loonheffingMetLhk).toBe(374.58);
      expect(r.verrekendeArbeidskorting).toBe(464.33);
    });

    it("loonheffingskorting aan -> inhouding = met LHK", () => {
      const r = calculatePayrollWithholding2027(base({ applyLoonheffingskorting: true }));
      expect(r.inhouding).toBe(374.58);
    });

    it("loonheffingskorting uit -> inhouding = zonder LHK", () => {
      const r = calculatePayrollWithholding2027(base({ applyLoonheffingskorting: false }));
      expect(r.inhouding).toBe(1075.67);
    });

    it("verschil tussen met en zonder is € 701,09", () => {
      const r = calculatePayrollWithholding2027(base({}));
      expect(r.verschil).toBeCloseTo(701.09, 2);
    });
  });

  describe("eerste tabelrijen (lage inkomens)", () => {
    it("€ 4,49 -> afronding naar beneden onder het laagste tabelloon, inhouding nihil", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 4.49 }));
      expect(r.assessable).toBe(true);
      expect(r.belowMinTabelloon).toBe(true);
      expect(r.loonheffingZonderLhk).toBe(0);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("€ 4,50 (laagste tabelloon) -> zonder € 1,58, met € 0,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 4.5 }));
      expect(r.belowMinTabelloon).toBe(false);
      expect(r.usedTabelloon).toBe(4.5);
      expect(r.loonheffingZonderLhk).toBe(1.58);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("€ 9,00 -> zonder € 3,17, met € 0,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 9 }));
      expect(r.loonheffingZonderLhk).toBe(3.17);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("€ 45,00 -> zonder € 16,08, met € 0,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 45 }));
      expect(r.loonheffingZonderLhk).toBe(16.08);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("€ 99,00 -> zonder € 35,42, met € 0,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 99 }));
      expect(r.loonheffingZonderLhk).toBe(35.42);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("€ 100,00 -> tabelloon € 99,00, zonder € 35,42", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 100 }));
      expect(r.usedTabelloon).toBe(99);
      expect(r.loonheffingZonderLhk).toBe(35.42);
    });

    it("€ 166,50 -> zonder € 59,67, met € 0,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 166.5 }));
      expect(r.loonheffingZonderLhk).toBe(59.67);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("€ 171,00 -> zonder € 61,25, met € 0,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 171 }));
      expect(r.usedTabelloon).toBe(171);
      expect(r.loonheffingZonderLhk).toBe(61.25);
      expect(r.loonheffingMetLhk).toBe(0);
    });

    it("met loonheffingskorting blijft de inhouding nihil bij lage inkomens", () => {
      for (const wage of [4.5, 9, 45, 99, 166.5, 171, 500]) {
        const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: wage, applyLoonheffingskorting: true }));
        expect(r.loonheffingMetLhk).toBe(0);
      }
    });
  });

  describe("tussenliggende bedragen (afronding naar beneden)", () => {
    it("€ 3.003,00 rondt af naar tabelloon € 3.001,50", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 3003 }));
      expect(r.usedTabelloon).toBe(3001.5);
      expect(r.loonheffingZonderLhk).toBe(1075.67);
    });

    it("€ 3.004,49 rondt af naar tabelloon € 3.001,50", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 3004.49 }));
      expect(r.usedTabelloon).toBe(3001.5);
    });

    it("€ 3.006,00 is exact het volgende tabelloon", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 3006 }));
      expect(r.usedTabelloon).toBe(3006);
      expect(r.loonheffingZonderLhk).toBe(1077.33);
      expect(r.loonheffingMetLhk).toBe(376.5);
    });
  });

  describe("nul, lege en ongeldige invoer", () => {
    it("€ 0 -> geen inhouding, onder het laagste tabelloon", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 0 }));
      expect(r.assessable).toBe(true);
      expect(r.belowMinTabelloon).toBe(true);
      expect(r.loonheffingZonderLhk).toBe(0);
      expect(r.loonheffingMetLhk).toBe(0);
      expect(r.verrekendeArbeidskorting).toBe(0);
    });

    it("expliciete nul (0) is geldig en verschilt van lege invoer (NaN)", () => {
      const zero = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 0 }));
      expect(zero.assessable).toBe(true);
      const empty = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: Number.NaN }));
      expect(empty.assessable).toBe(false);
    });

    it("negatief bedrag -> niet beoordeelbaar", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: -5 }));
      expect(r.assessable).toBe(false);
      expect(r.status).toBe("invalid_input");
    });

    it("NaN -> niet beoordeelbaar", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: Number.NaN }));
      expect(r.assessable).toBe(false);
    });
  });

  describe("hoge inkomens en hoogste tabelloon", () => {
    it("€ 11.407,50 (hoogste tabelloon) -> zonder/met € 4.802,00", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 11407.5 }));
      expect(r.aboveMaxTabelloon).toBe(false);
      expect(r.usedTabelloon).toBe(11407.5);
      expect(r.loonheffingZonderLhk).toBe(4802.0);
      expect(r.loonheffingMetLhk).toBe(4802.0);
      expect(r.verrekendeArbeidskorting).toBe(0);
    });

    it("€ 11.410 (net boven hoogste tabelloon) -> 49,50% over € 2,50", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 11410 }));
      expect(r.aboveMaxTabelloon).toBe(true);
      // verschil = € 2,50; 2,50 x 49,50% = € 1,2375 -> € 1,23 (naar beneden)
      expect(r.loonheffingZonderLhk).toBeCloseTo(4802.0 + 1.23, 2);
      expect(r.loonheffingMetLhk).toBeCloseTo(4802.0 + 1.23, 2);
    });

    it("€ 12.000 (boven hoogste tabelloon) -> 49,50% over € 592,50", () => {
      const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: 12000 }));
      expect(r.aboveMaxTabelloon).toBe(true);
      // verschil = € 592,50; 592,50 x 49,50% = € 293,2875 -> € 293,28
      expect(r.loonheffingZonderLhk).toBeCloseTo(4802.0 + 293.28, 2);
      expect(r.loonheffingMetLhk).toBeCloseTo(4802.0 + 293.28, 2);
      expect(r.verrekendeArbeidskorting).toBe(0);
    });
  });

  describe("centverschillen en arbeidskorting", () => {
    it("verrekende arbeidskorting is altijd niet-negatief voor tabelrijen", () => {
      for (const wage of [4.5, 171, 500, 958.5, 3001.5, 6000, 11000, 11407.5]) {
        const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: wage }));
        expect(r.verrekendeArbeidskorting).toBeGreaterThanOrEqual(0);
      }
    });

    it("zonder LHK is nooit lager dan met LHK", () => {
      for (const wage of [4.5, 171, 500, 958.5, 3001.5, 6000, 11000, 11407.5, 12000]) {
        const r = calculatePayrollWithholding2027(base({ fiscalMonthlyWage: wage }));
        expect(r.loonheffingZonderLhk).toBeGreaterThanOrEqual(r.loonheffingMetLhk);
      }
    });
  });

  describe("jaar- en landisolatie", () => {
    it("gebruikt uitsluitend het 2027-object (geen 2026-fallback)", () => {
      const obj = resolveRule({
        type: "payroll_withholding",
        country: "NL",
        locale: "nl-NL",
        year: 2027,
        id: "nl.payroll.withholding.monthly.2027",
      });
      expect(obj?.version).toBe("2027-01-01");
      expect(obj?.effective_from).toBe("2027-01-01");
    });
  });
});
