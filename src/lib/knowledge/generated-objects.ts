/**
 * AUTO-GENERATED FILE.
 * Do not edit manually.
 * Source: docs/v2/knowledge/objects/*.yml
 */

import type { KnowledgeObject } from "./types";

export const generatedKnowledgeObjects = [
  {
    "id": "be.tax.income.2026",
    "type": "tax_bracket",
    "country": "BE",
    "locale": "nl-BE",
    "title": {
      "nl-BE": "Belgische personenbelasting 2026",
      "fr-BE": "Impôt des personnes physiques Belgique 2026",
      "en-US": "Belgian personal income tax 2026"
    },
    "description": {
      "nl-BE": "Tarieven en belastingvrije som voor inkomstenjaar 2026 (aanslagjaar 2027), gebaseerd op de FOD Financiën.",
      "fr-BE": "Taux et somme exonérée pour l'exercice 2026 (année d'imposition 2027), basé sur le SPF Finances.",
      "en-US": "Tax rates and tax-free amount for income year 2026 (assessment year 2027), based on FPS Finance."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "FOD Financiën / SPF Finances"
    },
    "sources": [
      {
        "label": "FOD Financiën — Belastingtarieven",
        "url": "https://fin.belgium.be/nl/particulieren/belastingaangifte/inkomsten/belastingtarieven",
        "authority_level": "official",
        "domain": "fin.belgium.be",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "income",
      "2026",
      "belgium",
      "personenbelasting"
    ],
    "notes": {
      "nl-BE": "Inkomstenjaar 2026 = aanslagjaar 2027. De belastingvrije som vermindert de berekende belasting (niet het belastbare inkomen). Voor inkomstenjaar 2026 bedraagt de basis-som 11.180 euro, verrekend tegen het laagste tarief van 25%.",
      "fr-BE": "Exercice 2026 = année d'imposition 2027. La somme exonérée réduit l'impôt calculé (pas le revenu imposable). Pour l'exercice 2026, le montant de base est de 11.180 euros, déduit au taux le plus bas de 25%.",
      "en-US": "Income year 2026 = assessment year 2027. The tax-free amount reduces the calculated tax (not the taxable income). For income year 2026 the base amount is 11,180 EUR, offset at the lowest rate of 25%."
    },
    "data": {
      "year": 2026,
      "currency": "EUR",
      "applies_to": "individual",
      "assessment_year": 2027,
      "tax_free_amount": 11180,
      "tax_free_amount_rate": 0.25,
      "splitting": false,
      "brackets": [
        {
          "up_to": 16720,
          "rate": 0.25
        },
        {
          "up_to": 29510,
          "rate": 0.4
        },
        {
          "up_to": 51070,
          "rate": 0.45
        },
        {
          "up_to": null,
          "rate": 0.5
        }
      ]
    }
  },
  {
    "id": "be.tax.income.country_fallback.2026",
    "type": "tax_bracket",
    "country": "BE",
    "locale": "BE",
    "title": {
      "nl-BE": "Belgische personenbelasting 2026 — landfallback",
      "fr-BE": "Impôt des personnes physiques Belgique 2026 — fallback pays",
      "en-US": "Belgian personal income tax 2026 — country fallback"
    },
    "description": {
      "nl-BE": "Landfallback voor Belgische personenbelasting 2026, onafhankelijk van de taallocale.",
      "fr-BE": "Fallback au niveau pays pour l'impôt des personnes physiques belge 2026, indépendamment de la locale linguistique.",
      "en-US": "Country-level fallback for Belgian personal income tax 2026, independent of language locale."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "FOD Financiën / SPF Finances"
    },
    "sources": [
      {
        "label": "FOD Financiën — Belastingtarieven",
        "url": "https://fin.belgium.be/nl/particulieren/belastingaangifte/inkomsten/belastingtarieven",
        "authority_level": "official",
        "domain": "fin.belgium.be",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "fallback_for",
        "target": "be.tax.income.2026",
        "description": "Landfallback object voor Belgische personenbelasting, gebruikt wanneer een specifieke taallocale ontbreekt."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "income",
      "2026",
      "belgium",
      "fallback"
    ],
    "notes": {
      "nl-BE": "Identieke tarieven als be.tax.income.2026, maar op country-niveau (locale BE) zodat fr-BE en andere Belgische locales hierop kunnen terugvallen.",
      "fr-BE": "Taux identiques à be.tax.income.2026, mais au niveau pays (locale BE), pour que les locales belges comme fr-BE puissent y faire appel.",
      "en-US": "Identical rates to be.tax.income.2026, but at country level (locale BE) so that Belgian locales like fr-BE can fall back to it."
    },
    "data": {
      "year": 2026,
      "currency": "EUR",
      "applies_to": "individual",
      "assessment_year": 2027,
      "tax_free_amount": 11180,
      "tax_free_amount_rate": 0.25,
      "splitting": false,
      "brackets": [
        {
          "up_to": 16720,
          "rate": 0.25
        },
        {
          "up_to": 29510,
          "rate": 0.4
        },
        {
          "up_to": 51070,
          "rate": 0.45
        },
        {
          "up_to": null,
          "rate": 0.5
        }
      ]
    }
  },
  {
    "id": "be.vat.country_fallback",
    "type": "vat_rate",
    "country": "BE",
    "locale": "BE",
    "title": {
      "nl-BE": "Belgische BTW-tarieven — landfallback",
      "fr-BE": "Taux de TVA belges — fallback pays"
    },
    "description": {
      "nl-BE": "Landfallback BTW-tarieven voor België, onafhankelijk van de taallocale.",
      "fr-BE": "Taux de TVA belges de fallback au niveau pays, indépendamment de la locale linguistique."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "FOD Financiën"
    },
    "sources": [
      {
        "label": "FOD Financiën — BTW-tarieven",
        "url": "https://finances.belgium.be/nl/ondernemingen/btw/tarieven",
        "authority_level": "official",
        "domain": "finances.belgium.be",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "fallback_for",
        "target": "be.vat.standard",
        "description": "Landfallback object voor Belgische BTW-tarieven, gebruikt wanneer een specifieke taallocale ontbreekt."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "vat",
      "tax",
      "2026",
      "belgium",
      "fallback"
    ],
    "notes": {
      "nl-BE": "Identieke tarieven als be.vat.standard, maar op country-niveau (locale BE) zodat fr-BE en andere Belgische locales hierop kunnen terugvallen.",
      "fr-BE": "Taux identiques à be.vat.standard, mais au niveau pays (locale BE), pour que les locales belges comme fr-BE puissent y faire appel."
    },
    "data": {
      "default_rate": 21,
      "currency": "EUR",
      "rates": [
        {
          "value": 21,
          "label": "hoog tarief",
          "category": "standard"
        },
        {
          "value": 12,
          "label": "middentarief",
          "category": "reduced"
        },
        {
          "value": 6,
          "label": "laag tarief",
          "category": "reduced_low"
        },
        {
          "value": 0,
          "label": "nultarief",
          "category": "zero"
        }
      ]
    }
  },
  {
    "id": "be.vat.standard",
    "type": "vat_rate",
    "country": "BE",
    "locale": "nl-BE",
    "title": {
      "nl-BE": "Standaard BTW-tarieven België",
      "fr-BE": "Taux de TVA standard en Belgique"
    },
    "description": {
      "nl-BE": "De BTW-tarieven voor België in 2026.",
      "fr-BE": "Les taux de TVA en Belgique pour 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "FOD Financiën"
    },
    "sources": [
      {
        "label": "FOD Financiën — BTW-tarieven",
        "url": "https://finances.belgium.be/nl/ondernemingen/btw/tarieven",
        "authority_level": "official",
        "domain": "finances.belgium.be",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "replaces",
        "target": "be.vat.standard",
        "description": "Placeholder relation to satisfy required field."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "vat",
      "tax",
      "2026",
      "belgium"
    ],
    "notes": {
      "nl-BE": "Belgische BTW-tarieven 2026. Laag tarief (6%) voor basisbehoeften; middentarief (12%) voor diensten zoals restaurant en sloop.",
      "fr-BE": "Taux de TVA belges 2026. Taux réduit (6%) pour les biens de première nécessité; taux intermédiaire (12%) pour certains services."
    },
    "data": {
      "default_rate": 21,
      "currency": "EUR",
      "rates": [
        {
          "value": 21,
          "label": "hoog tarief",
          "category": "standard"
        },
        {
          "value": 12,
          "label": "middentarief",
          "category": "reduced"
        },
        {
          "value": 6,
          "label": "laag tarief",
          "category": "reduced_low"
        },
        {
          "value": 0,
          "label": "nultarief",
          "category": "zero"
        }
      ]
    }
  },
  {
    "id": "de.tax.income.2026",
    "type": "tax_bracket",
    "country": "DE",
    "locale": "de-DE",
    "title": {
      "de-DE": "Deutsche Einkommensteuer 2026",
      "en-US": "German income tax 2026"
    },
    "description": {
      "de-DE": "Grundtarif der deutschen Einkommensteuer für Veranlagungszeitraum 2026, basierend auf § 32a EStG.",
      "en-US": "German income tax basic tariff for assessment period 2026, based on § 32a EStG."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Bundesministerium der Finanzen"
    },
    "sources": [
      {
        "label": "Gesetze im Internet — § 32a EStG (geldend ab Veranlagungszeitraum 2026)",
        "url": "https://www.gesetze-im-internet.de/estg/__32a.html",
        "authority_level": "official",
        "domain": "gesetze-im-internet.de",
        "last_verified": "2026-06-30"
      },
      {
        "label": "Bundesministerium der Finanzen — Einkommensteuer",
        "url": "https://www.bundesfinanzministerium.de/Steuern/Steuerarten/Einkommensteuer",
        "authority_level": "official",
        "domain": "bundesfinanzministerium.de",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "income",
      "2026",
      "germany"
    ],
    "notes": {
      "de-DE": "Grundtarif für alleinstehende Steuerpflichtige. Für zusammenveranlagte Ehegatten gilt das Splitting-Verfahren (§ 32a Abs. 5 EStG): das Zweifache des Steuerbetrags für die Hälfte des gemeinsamen Einkommens.",
      "en-US": "Basic tariff for individual taxpayers. For jointly assessed spouses the splitting procedure applies (§ 32a Abs. 5 EStG): twice the tax calculated on half of the combined income."
    },
    "data": {
      "year": 2026,
      "currency": "EUR",
      "applies_to": "individual",
      "basic_allowance": 12348,
      "splitting": true,
      "brackets": [
        {
          "up_to": 12348,
          "rate": 0
        },
        {
          "up_to": 17799,
          "rate": null,
          "formula": "(914.51 * y + 1400) * y",
          "formula_note": "y = (income - 12348) / 10000"
        },
        {
          "up_to": 69878,
          "rate": null,
          "formula": "(173.10 * z + 2397) * z + 1034.87",
          "formula_note": "z = (income - 17799) / 10000"
        },
        {
          "up_to": 277825,
          "rate": 0.42,
          "base_offset": -11135.63
        },
        {
          "up_to": null,
          "rate": 0.45,
          "base_offset": -19470.38
        }
      ]
    }
  },
  {
    "id": "de.vat.standard",
    "type": "vat_rate",
    "country": "DE",
    "locale": "de-DE",
    "title": {
      "de-DE": "Mehrwertsteuersätze Deutschland",
      "en-US": "German standard VAT rates"
    },
    "description": {
      "de-DE": "Die Mehrwertsteuersätze für Deutschland in 2026.",
      "en-US": "Standard VAT rates applicable in Germany in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Bundeszentralamt für Steuern"
    },
    "sources": [
      {
        "label": "Bundeszentralamt für Steuern — Mehrwertsteuer",
        "url": "https://www.bzst.de/DE/Steuern_International/Mehrwertsteuer/mehrwertsteuer_node.html",
        "authority_level": "official",
        "domain": "bzst.de",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "replaces",
        "target": "de.vat.standard",
        "description": "Placeholder relation to satisfy required field."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "vat",
      "tax",
      "2026",
      "germany"
    ],
    "notes": {
      "de-DE": "Deutsche Mehrwertsteuersätze 2026. Standard 19%, ermäßigt 7%. Quellen-URL bei nächster offizieller Überprüfung verifizieren.",
      "en-US": "German VAT rates 2026. Standard 19%, reduced 7%. Source URL to verify during next official source review."
    },
    "data": {
      "default_rate": 19,
      "currency": "EUR",
      "rates": [
        {
          "value": 19,
          "label": "Standardsatz",
          "category": "standard"
        },
        {
          "value": 7,
          "label": "ermäßigter Satz",
          "category": "reduced"
        }
      ]
    }
  },
  {
    "id": "es.tax.income.2026",
    "type": "tax_bracket",
    "country": "ES",
    "locale": "es-ES",
    "title": {
      "es-ES": "Impuesto sobre la Renta de las Personas Físicas — escala 2026",
      "en-US": "Spanish personal income tax — 2026 scale",
      "nl-BE": "Spaanse inkomstenbelasting — schaal 2026"
    },
    "description": {
      "es-ES": "Escala estatal del IRPF para el ejercicio impositivo 2026 (rentas de 2026). En espera de publicación oficial de los tipos impositivos y tramos por la Agencia Tributaria / Ley de Presupuestos.",
      "en-US": "State IRPF scale for the 2026 tax year (2026 income). Pending official publication of rates and brackets by the Agencia Tributaria / Budget Law.",
      "nl-BE": "Staatsschaal IRPF voor belastingjaar 2026 (inkomsten 2026). In afwachting van officiële publicatie van tarieven en schijven door de Agencia Tributaria / Begrotingswet."
    },
    "status": "draft",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Agencia Tributaria / Ministerio de Hacienda"
    },
    "sources": [
      {
        "label": "Agencia Tributaria — IRPF",
        "url": "https://sede.agenciatributaria.gob.es/Sede/irpf.html",
        "authority_level": "official",
        "domain": "sede.agenciatributaria.gob.es",
        "last_verified": "2026-06-30"
      },
      {
        "label": "BOE — Ley 35/2006 del Impuesto sobre la Renta de las Personas Físicas",
        "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
        "authority_level": "official",
        "domain": "boe.es",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "related",
        "target": "es.vat.standard",
        "description": "Objecto del mismo país (España) para otro tipo de regla fiscal."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "income",
      "2026",
      "spain",
      "draft"
    ],
    "notes": {
      "es-ES": "La escala del IRPF para 2026 (rentas de 2026) no está publicada en la Sede electrónica de la Agencia Tributaria a fecha 30 de junio de 2026. El objeto permanece en draft hasta que se publiquen los tramos y tipos oficiales.",
      "en-US": "The IRPF scale for 2026 (2026 income) is not published on the Agencia Tributaria electronic site as of 30 June 2026. The object remains draft until official brackets and rates are published.",
      "nl-BE": "De IRPF-schaal voor 2026 (inkomsten 2026) is op 30 juni 2026 nog niet gepubliceerd op de elektronische site van de Agencia Tributaria. Het object blijft draft totdat de officiële schijven en tarieven verschijnen."
    },
    "data": {
      "year": 2026,
      "currency": "EUR",
      "applies_to": "individual",
      "brackets": []
    }
  },
  {
    "id": "es.vat.standard",
    "type": "vat_rate",
    "country": "ES",
    "locale": "es-ES",
    "title": {
      "es-ES": "Tipos de IVA en España",
      "en-US": "Spanish standard VAT rates"
    },
    "description": {
      "es-ES": "Los tipos de IVA aplicables en España en 2026.",
      "en-US": "Standard VAT rates applicable in Spain in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Agencia Tributaria"
    },
    "sources": [
      {
        "label": "Agencia Tributaria — IVA",
        "url": "https://sede.agenciatributaria.gob.es/Sede/impuestos-tasas/iva/introduccion.html",
        "authority_level": "official",
        "domain": "agenciatributaria.gob.es",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "replaces",
        "target": "es.vat.standard",
        "description": "Placeholder relation to satisfy required field."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "vat",
      "tax",
      "2026",
      "spain"
    ],
    "notes": {
      "es-ES": "Tipos de IVA españoles 2026. General 21%, reducido 10%, superreducido 4%. URL de fuente a verificar en la próxima revisión oficial.",
      "en-US": "Spanish VAT rates 2026. Standard 21%, reduced 10%, super-reduced 4%. Source URL to verify during next official source review."
    },
    "data": {
      "default_rate": 21,
      "currency": "EUR",
      "rates": [
        {
          "value": 21,
          "label": "tipo general",
          "category": "standard"
        },
        {
          "value": 10,
          "label": "tipo reducido",
          "category": "reduced"
        },
        {
          "value": 4,
          "label": "tipo superreducido",
          "category": "reduced_low"
        },
        {
          "value": 0,
          "label": "tipo cero",
          "category": "zero"
        }
      ]
    }
  },
  {
    "id": "fr.tax.income.2026",
    "type": "tax_bracket",
    "country": "FR",
    "locale": "fr-FR",
    "title": {
      "fr-FR": "Impôt sur le revenu — barème 2026 (revenus 2026)",
      "en-US": "French income tax — 2026 schedule (2026 income)",
      "nl-BE": "Franse inkomstenbelasting — tarief 2026 (inkomsten 2026)"
    },
    "description": {
      "fr-FR": "Barème de l'impôt sur le revenu pour les revenus de l'année 2026 (imposition 2027). En attente de publication officielle par la loi de finances pour 2027.",
      "en-US": "French income tax schedule for income year 2026 (taxation 2027). Pending official publication by the 2027 finance law.",
      "nl-BE": "Franse inkomstenbelastingtarief voor inkomstenjaar 2026 (aanslag 2027). In afwachting van officiële publicatie via de financiële wet 2027."
    },
    "status": "draft",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Ministère chargé des finances / Service Public / DILA"
    },
    "sources": [
      {
        "label": "Service Public — Quel est le barème de l'impôt sur le revenu ?",
        "url": "https://www.service-public.fr/particuliers/vosdroits/F1419",
        "authority_level": "official",
        "domain": "service-public.gouv.fr",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "related",
        "target": "fr.vat.standard",
        "description": "Object du même pays (France) pour un autre type de règle fiscale."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "income",
      "2026",
      "france",
      "draft"
    ],
    "notes": {
      "fr-FR": "Le barème de l'impôt sur le revenu applicable aux revenus de 2025 (imposition 2026) est publié, mais le barème pour les revenus de 2026 (imposition 2027) ne l'est pas encore. L'object reste en draft jusqu'à publication officielle de la loi de finances pour 2027.",
      "en-US": "The income tax schedule for 2025 income (taxation 2026) is published, but the schedule for 2026 income (taxation 2027) is not yet available. This object remains draft until the 2027 finance law is published.",
      "nl-BE": "Het inkomstenbelastingtarief voor inkomsten 2025 (aanslag 2026) is gepubliceerd, maar het tarief voor inkomsten 2026 (aanslag 2027) is dat nog niet. Het object blijft draft totdat de financiële wet 2027 verschijnt."
    },
    "data": {
      "year": 2026,
      "currency": "EUR",
      "applies_to": "individual",
      "assessment_year": 2027,
      "brackets": []
    }
  },
  {
    "id": "fr.vat.standard",
    "type": "vat_rate",
    "country": "FR",
    "locale": "fr-FR",
    "title": {
      "fr-FR": "Taux de TVA en France",
      "en-US": "French standard VAT rates"
    },
    "description": {
      "fr-FR": "Les taux de TVA applicables en France en 2026.",
      "en-US": "Standard VAT rates applicable in France in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Direction générale des Finances publiques"
    },
    "sources": [
      {
        "label": "Direction générale des Finances publiques — Taux de TVA",
        "url": "https://www.impots.gouv.fr/professionnel/annexes/taux-tva",
        "authority_level": "official",
        "domain": "impots.gouv.fr",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "replaces",
        "target": "fr.vat.standard",
        "description": "Placeholder relation to satisfy required field."
      }
    ],
    "used_by": [],
    "version": "2026-01-01",
    "tags": [
      "vat",
      "tax",
      "2026",
      "france"
    ],
    "notes": {
      "fr-FR": "Taux de TVA français 2026. Taux normal 20%, taux intermédiaire 10%, taux réduit 5,5%, taux super réduit 2,1%. URL source à vérifier au prochain contrôle officiel.",
      "en-US": "French VAT rates 2026. Standard 20%, intermediate 10%, reduced 5.5%, super-reduced 2.1%. Source URL to verify during next official source review."
    },
    "data": {
      "default_rate": 20,
      "currency": "EUR",
      "rates": [
        {
          "value": 20,
          "label": "taux normal",
          "category": "standard"
        },
        {
          "value": 10,
          "label": "taux intermédiaire",
          "category": "reduced"
        },
        {
          "value": 5.5,
          "label": "taux réduit",
          "category": "reduced_low"
        },
        {
          "value": 2.1,
          "label": "taux super réduit",
          "category": "super_reduced"
        },
        {
          "value": 0,
          "label": "taux zéro",
          "category": "zero"
        }
      ]
    }
  },
  {
    "id": "nl.allowance.childbudget.2027",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Kindgebonden budget 2027 — engine parameters"
    },
    "description": {
      "nl-NL": "Parameters voor de berekening van het kindgebonden budget in 2027 zoals gebruikt door de Kindgebonden budget 2027 calculator."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "Dienst Toeslagen"
    },
    "sources": [
      {
        "label": "Staatscourant 2026, 43045 — onderdeel X (bedragen Wet op het kindgebonden budget)",
        "url": "https://zoek.officielebekendmakingen.nl/stcrt-2026-43045.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Staatsblad 2024, 433 — afbouwpercentages kindgebonden budget",
        "url": "https://zoek.officielebekendmakingen.nl/stb-2024-433.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Kamerstuk 37060, nr. 1 — uitstel tweede knikpunt naar 2028",
        "url": "https://zoek.officielebekendmakingen.nl/kst-37060-1.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Handboek Dienst Toeslagen — Kindgebonden budget",
        "url": "https://handboek.toeslagen.nl/htsn/23-kindgebonden-budget-kindgebonden-budget/",
        "authority_level": "official",
        "domain": "handboek.toeslagen.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Dienst Toeslagen — Maximaal vermogen kindgebonden budget",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/kindgebonden-budget/content/maximaal-vermogen-kindgebonden-budget",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Rijksoverheid — Wat verandert er op 1 januari 2027",
        "url": "https://www.rijksoverheid.nl/actueel/nieuws/2026/12/16/szw-wat-verandert-er-op-1-januari-2027",
        "authority_level": "official",
        "domain": "rijksoverheid.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.kindgebonden-budget-2027",
        "description": "Gebruikt door de Kindgebonden budget 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.kindgebonden-budget-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "allowance",
      "child_budget",
      "kindgebonden_budget",
      "2027",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Formuleparameters voor het kindgebonden budget 2027 (Wet op het kindgebonden budget). Jaarbedrag = (aantal kinderen x basisbedrag) + (kinderen 12-15 x verhoging 12-15) + (kinderen 16-17 x verhoging 16-17) + (alleenstaandeouderkop als er geen toeslagpartner is). Daarna wordt het jaarbedrag verlaagd met het afbouwpercentage (8,05%) over het toetsingsinkomen boven het drempelinkomen (€ 30.910 zonder partner / € 40.560 met partner). Er is in 2027 geen tweede knikpunt (uitgesteld naar 2028). Vermogensgrenzen: € 119.122 (zonder toeslagpartner) / € 158.748 (met toeslagpartner). Het vermogen van minderjarige kinderen telt mee bij het vermogen van de ouder. Doelmatigheidsgrens (Awir artikel 14 lid 5): een jaarbedrag onder € 24 wordt niet toegekend. Het jaarbedrag wordt rekenkundig afgerond op hele euro's (Awir artikel 14 lid 4).\n"
    },
    "data": {
      "allowance_type": "kindgebonden_budget",
      "currency": "EUR",
      "period": "year",
      "base_amount_per_child": 2716,
      "age_increase_12_15": 743,
      "age_increase_16_17": 990,
      "single_parent_supplement": 3505,
      "income_threshold_single": 30910,
      "income_threshold_couple": 40560,
      "reduction_rate": 0.0805,
      "wealth_limit_single": 119122,
      "wealth_limit_couple": 158748,
      "minimum_yearly_benefit": 24
    }
  },
  {
    "id": "nl.allowance.health",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Zorgtoeslag 2026"
    },
    "description": {
      "nl-NL": "Drempels en maximumbedragen voor zorgtoeslag in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Dienst Toeslagen — Zorgtoeslag",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/maximaal-inkomen-voor-zorgtoeslag",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      },
      {
        "label": "Toeslagenkaart 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/toeslagenkaart",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.toeslagen-calculator",
        "description": "Gebruikt door de Toeslagen Calculator."
      }
    ],
    "used_by": [
      "calculator.toeslagen-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "allowance",
      "health",
      "zorgtoeslag",
      "2026",
      "netherlands",
      "reference",
      "general"
    ],
    "notes": {
      "nl-NL": "De exacte toeslag hangt af van inkomen, vermogen en huishouden. Controleer altijd de officiële proefberekening op Toeslagen.nl. Dit object is een algemeen referentie-object met drempels en maximumbedragen; de exacte berekeningsparameters voor de Allowance Engine staan in `nl.allowance.health.2026`."
    },
    "data": {
      "allowance_type": "zorgtoeslag",
      "currency": "EUR",
      "period": "year",
      "max_amount_single": 1550,
      "max_amount_couple": 2963,
      "income_limit_single": 40857,
      "income_limit_couple": 51142,
      "wealth_limit_single": 146011,
      "wealth_limit_couple": 184633
    }
  },
  {
    "id": "nl.allowance.health.2026",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Zorgtoeslag 2026 — engine parameters"
    },
    "description": {
      "nl-NL": "Parameters voor de zorgtoeslagberekening in 2026 zoals gebruikt door de Allowance Engine."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "Dienst Toeslagen"
    },
    "sources": [
      {
        "label": "Dienst Toeslagen — Zorgtoeslag",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/maximaal-inkomen-voor-zorgtoeslag",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      },
      {
        "label": "Toeslagenkaart 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/toeslagenkaart",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.toeslagen-calculator",
        "description": "Gebruikt door de Toeslagen Calculator."
      }
    ],
    "used_by": [
      "calculator.toeslagen-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "allowance",
      "health",
      "zorgtoeslag",
      "2026",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Deze parameters komen overeen met de hardcoded ZORG_2026 waarden in de vorige versie van de Allowance Engine. Dit object bevat de exacte engine-parameters; algemene drempels en maximumbedragen staan in `nl.allowance.health`. De exacte toeslag hangt af van inkomen, vermogen en huishouden."
    },
    "data": {
      "allowance_type": "zorgtoeslag",
      "currency": "EUR",
      "period": "year",
      "income_limit_single": 40857,
      "income_limit_couple": 51142,
      "base_benefit": 129,
      "reduction_threshold_single": 29736,
      "reduction_threshold_couple": 29736,
      "reduction_rate": 0.1373
    }
  },
  {
    "id": "nl.allowance.health.2027",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Zorgtoeslag 2027 — engine parameters"
    },
    "description": {
      "nl-NL": "Parameters voor de zorgtoeslagberekening in 2027 zoals gebruikt door de Zorgtoeslag 2027 calculator (formuleberekening)."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-12-31",
      "name": "Dienst Toeslagen"
    },
    "sources": [
      {
        "label": "Dienst Toeslagen — Hoeveel zorgtoeslag krijg ik",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/hoeveel-zorgtoeslag",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Dienst Toeslagen — Maximaal inkomen voor zorgtoeslag",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/maximaal-inkomen-voor-zorgtoeslag",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Staatsblad 2025, 412 — percentages drempel- en toetsingsinkomen zorgtoeslag",
        "url": "https://zoek.officielebekendmakingen.nl/stb-2025-412.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Staatscourant 2026, 41699 — standaardpremie 2027",
        "url": "https://zoek.officielebekendmakingen.nl/stcrt-2026-41699.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Staatscourant 2026, 38817 — minimumloon 1 januari 2027",
        "url": "https://zoek.officielebekendmakingen.nl/stcrt-2026-38817.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Staatscourant 2026, 40523 — vermogenstoets zorgtoeslag 2027",
        "url": "https://zoek.officielebekendmakingen.nl/stcrt-2026-40523.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Handboek Dienst Toeslagen — Zorgtoeslag",
        "url": "https://handboek.toeslagen.nl/htsn/21-zorgtoeslag-zorgtoeslag/",
        "authority_level": "official",
        "domain": "handboek.toeslagen.nl",
        "last_verified": "2026-12-31"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zorgtoeslag-2027",
        "description": "Gebruikt door de Zorgtoeslag 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.zorgtoeslag-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "allowance",
      "health",
      "zorgtoeslag",
      "2027",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Formuleparameters voor zorgtoeslag 2027 (Wet op de zorgtoeslag). Normpremie = norm_percentage x drempelinkomen + reduction_rate x max(0, toetsingsinkomen - drempelinkomen). Zorgtoeslag = standaardpremie (alleen) of 2 x standaardpremie (met partner) minus normpremie. De normpremie wordt afgerond op hele euro's; het jaarbedrag is de standaardpremie (x2 met partner) minus die afgeronde normpremie. Het maandbedrag is het jaarbedrag gedeeld door 12, naar beneden afgerond op hele euro's. Drempelinkomen = referentiemaandloon 1 januari 2027 (€ 2.385,00) x 12 x 108% = € 30.909,60, afgerond naar € 30.910. Inkomens- en vermogensgrenzen zijn de officieel gepubliceerde waarden van Dienst Toeslagen.\n"
    },
    "data": {
      "allowance_type": "zorgtoeslag",
      "currency": "EUR",
      "period": "year",
      "standard_premium": 2286,
      "reference_monthly_wage": 2385,
      "threshold_income": 30910,
      "norm_percentage_single": 0.0193,
      "norm_percentage_couple": 0.04307,
      "reduction_rate": 0.1376,
      "income_limit_single": 43017,
      "income_limit_couple": 54290,
      "wealth_limit_single": 119122,
      "wealth_limit_couple": 158748,
      "max_monthly_single": 140,
      "max_monthly_couple": 270
    }
  },
  {
    "id": "nl.allowance.rent",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Huurtoeslag 2026"
    },
    "description": {
      "nl-NL": "Drempels voor huurtoeslag in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "dienst_toeslagen"
    },
    "sources": [
      {
        "label": "Dienst Toeslagen — Huurtoeslag",
        "url": "https://www.toeslagen.nl/huurtoeslag",
        "authority_level": "official",
        "domain": "toeslagen.nl",
        "last_verified": "2026-06-29"
      },
      {
        "label": "Toeslagenkaart 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/toeslagenkaart",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.toeslagen-calculator",
        "description": "Gebruikt door de Toeslagen Calculator."
      }
    ],
    "used_by": [
      "calculator.toeslagen-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "allowance",
      "rent",
      "huurtoeslag",
      "2026",
      "netherlands",
      "reference",
      "general"
    ],
    "notes": {
      "nl-NL": "De hoogte van de huurtoeslag hangt af van huur, inkomen, huishouden, leeftijd en vermogen. De exacte berekening vereist de officiële proefberekening op Toeslagen.nl. Dit object is een algemeen referentie-object met drempels en maximumbedragen; de exacte berekeningsparameters voor de Allowance Engine staan in `nl.allowance.rent.2026`."
    },
    "data": {
      "allowance_type": "huurtoeslag",
      "currency": "EUR",
      "period": "month",
      "rent_cap": 932.93,
      "age_threshold": 21,
      "wealth_limit_single": 38479,
      "wealth_limit_couple": 76958
    }
  },
  {
    "id": "nl.allowance.rent.2026",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Huurtoeslag 2026 — engine parameters"
    },
    "description": {
      "nl-NL": "Parameters voor de huurtoeslagberekening in 2026 zoals gebruikt door de Allowance Engine."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-09-22",
      "name": "Dienst Toeslagen"
    },
    "sources": [
      {
        "label": "Dienst Toeslagen — Huurtoeslag",
        "url": "https://www.toeslagen.nl/huurtoeslag",
        "authority_level": "official",
        "domain": "toeslagen.nl",
        "last_verified": "2026-06-30"
      },
      {
        "label": "Toeslagenkaart 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/toeslagenkaart",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      },
      {
        "label": "Dienst Toeslagen — Berekening huurtoeslag 2026",
        "url": "https://download.belastingdienst.nl/toeslagen/docs/berekening_huurtoeslag_tg0831z62fd.pdf",
        "authority_level": "official",
        "domain": "download.belastingdienst.nl",
        "last_verified": "2026-09-22"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.toeslagen-calculator",
        "description": "Gebruikt door de Toeslagen Calculator."
      }
    ],
    "used_by": [
      "calculator.toeslagen-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "allowance",
      "rent",
      "huurtoeslag",
      "2026",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Rekenparameters uit Berekening huurtoeslag 2026. De calculator neemt een huishouden van 1 of 2 personen van 21 jaar of ouder aan. Vermogen, medebewoners en overige voorwaarden worden niet getoetst."
    },
    "data": {
      "allowance_type": "huurtoeslag",
      "currency": "EUR",
      "period": "month",
      "max_rent": 932.93,
      "base_rent_single": 202.52,
      "base_rent_couple": 200.71,
      "quality_discount_limit": 498.2,
      "cap_limit_one_or_two": 713.02,
      "income_threshold_single": 23425,
      "income_threshold_couple": 31500,
      "reduction_rate_single": 0.27,
      "reduction_rate_couple": 0.22
    }
  },
  {
    "id": "nl.allowance.rent.2027",
    "type": "allowance_threshold",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Huurtoeslag 2027 — engine parameters"
    },
    "description": {
      "nl-NL": "Parameters voor de huurtoeslagberekening in 2027 zoals gebruikt door de Huurtoeslag 2027 calculator (formuleberekening)."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-12-31",
      "name": "Dienst Toeslagen"
    },
    "sources": [
      {
        "label": "Regeling huurtoeslaggrenzen 2027",
        "url": "https://zoek.officielebekendmakingen.nl/stcrt-2026-39507.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Volkshuisvesting Nederland — Huurtoeslagparameters 2026-2027",
        "url": "https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/inkomensgrenzen-huurprijsgrenzen-en-huurtoeslagparameters/huurtoeslagparameters",
        "authority_level": "official",
        "domain": "volkshuisvestingnederland.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Handboek Dienst Toeslagen — Huurtoeslag",
        "url": "https://handboek.toeslagen.nl/htsn/20-huurtoeslag-huurtoeslag/",
        "authority_level": "official",
        "domain": "handboek.toeslagen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Dienst Toeslagen — Hoeveel huurtoeslag krijg ik",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/huurtoeslag/content/hoeveel-huurtoeslag",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Dienst Toeslagen — Maximaal vermogen huurtoeslag",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/huurtoeslag/content/maximaal-vermogen-huurtoeslag",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Staatsblad 2024, 426 — vereenvoudiging huurtoeslag",
        "url": "https://zoek.officielebekendmakingen.nl/stb-2024-426.html",
        "authority_level": "official",
        "domain": "officielebekendmakingen.nl",
        "last_verified": "2026-12-31"
      },
      {
        "label": "Dienst Toeslagen — Thuiswonende kinderen met inkomen",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/toeslagen/huurtoeslag/uw-inkomen-is-niet-te-hoog-voor-de-huurtoeslag/ik-heb-thuiswonende-kinderen-met-inkomen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-31"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.huurtoeslag-2027",
        "description": "Gebruikt door de Huurtoeslag 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.huurtoeslag-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "allowance",
      "rent",
      "huurtoeslag",
      "2027",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Formuleparameters voor huurtoeslag 2027 (Wet op de huurtoeslag, na de vereenvoudiging van 2026). Rekenhuur = min(kale huur, maximale huurgrens). De maximale huurgrens is de jongerengrens wanneer iedereen in het huishouden jonger is dan 21 jaar. Basishuur = het deel van de huur dat de huurder altijd zelf betaalt (eenpersoons € 212,70, meerpersoons € 210,89). Daarboven: 100% tot de kwaliteitskortingsgrens, 65% tot de aftoppingsgrens en 40% tot de maximale huurgrens. De aftoppingsgrens is € 740,12 voor 1 of 2 personen en € 793,18 voor 3 of meer personen. Inkomensafbouw: boven het minimum-inkomensijkpunt (€ 24.150 / € 32.475) wordt de toeslag verlaagd met 27% (eenpersoons) of 22% (meerpersoons) van het meerdere inkomen per jaar. Doelmatigheidsgrens: een jaarhuurtoeslag onder € 24 wordt niet toegekend. Vermogensgrenzen: € 39.480 (zonder toeslagpartner) / € 78.960 (met toeslagpartner). Overige medebewoners hebben elk een individuele vermogensgrens van € 39.480. Vrijstelling thuiswonende kinderen tot 23 jaar: € 6.380 per kind per jaar (geldt nog in het kalenderjaar waarin het kind 23 wordt).\n"
    },
    "data": {
      "allowance_type": "huurtoeslag",
      "currency": "EUR",
      "period": "month",
      "max_rent": 959.71,
      "youth_max_rent": 517.14,
      "base_rent_single": 212.7,
      "base_rent_multi": 210.89,
      "quality_discount_limit": 517.14,
      "cap_limit_one_or_two": 740.12,
      "cap_limit_three_or_more": 793.18,
      "income_threshold_single": 24150,
      "income_threshold_multi": 32475,
      "reduction_rate_single": 0.27,
      "reduction_rate_multi": 0.22,
      "wealth_limit_single": 39480,
      "wealth_limit_multi": 78960,
      "rate_100": 1,
      "rate_65": 0.65,
      "rate_40": 0.4,
      "minimum_yearly_benefit": 24,
      "wealth_limit_medebewoner": 39480,
      "child_income_exemption": 6380
    }
  },
  {
    "id": "nl.import.bpm.manual",
    "type": "import_cost",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Bpm bij import personenauto's en campers"
    },
    "description": {
      "nl-NL": "Bpm (belasting van personenauto's en motorrijwielen) moet bij import handmatig worden ingeschat of berekend via de officiële Belastingdienst-tool."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Hoe kan ik de bpm berekenen?",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/hoe-bpm-berekenen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      },
      {
        "label": "Belastingdienst — Bpm berekenen voor een personenauto",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/personenauto-bpm-tarief-berekenen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      },
      {
        "label": "Belastingdienst — Hoe bereken ik de bpm voor een kampeerauto?",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/kampeerauto-bpm-tarief-berekenen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.auto-importkosten-berekenen",
        "description": "Gebruikt door de Auto Importkosten Calculator."
      },
      {
        "relation": "depends_on",
        "target": "nl.vat.standard",
        "description": "Btw-regels kunnen van invloed zijn op de totale importkosten."
      }
    ],
    "used_by": [
      "calculator.auto-importkosten-berekenen"
    ],
    "version": "2026-01-01",
    "tags": [
      "import",
      "bpm",
      "vehicle",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De bpm wordt niet automatisch berekend in de calculator. Gebruikers vullen een geschatte bpm in op basis van de officiële Belastingdienst-tool. Elektrische auto's kunnen onder voorwaarden vrijgesteld zijn."
    },
    "data": {
      "cost_type": "bpm",
      "requires_manual_input": true,
      "applies_to": [
        "passenger_car",
        "motor_vehicle",
        "camper"
      ],
      "exempt_when": [
        "electric_vehicle_under_conditions"
      ],
      "calculation_method": "official_bpm_tool"
    }
  },
  {
    "id": "nl.import.costs.2026",
    "type": "import_cost",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Auto-importkosten 2026 — engine parameters"
    },
    "description": {
      "nl-NL": "Standaardwaarden voor de kostencategorieën bij het importeren van een voertuig in 2026, zoals gebruikt door de Import Cost Engine. De bpm blijft handmatige invoer."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "RDW / Belastingdienst"
    },
    "sources": [
      {
        "label": "RDW — Voertuigen importeren",
        "url": "https://www.rdw.nl/invoeren-exporteren-doorvoeren/invoeren-binnen-europa",
        "authority_level": "official",
        "domain": "rdw.nl",
        "last_verified": "2026-06-30"
      },
      {
        "label": "Belastingdienst — Bpm bij invoer",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/bpm/content/hoe-bpm-berekenen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.auto-importkosten-berekenen",
        "description": "Gebruikt door de Auto Importkosten Calculator."
      },
      {
        "relation": "depends_on",
        "target": "nl.import.bpm.manual",
        "description": "De bpm is handmatige invoer en wordt apart vastgelegd in nl.import.bpm.manual."
      }
    ],
    "used_by": [
      "calculator.auto-importkosten-berekenen"
    ],
    "version": "2026-01-01",
    "tags": [
      "import",
      "vehicle",
      "costs",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "Deze standaardwaarden (alle 0) komen overeen met de vorige hardcoded defaults in de Import Cost Engine. De werkelijke kosten worden door de gebruiker ingevoerd; indien niet ingevuld wordt de standaardwaarde 0 gebruikt. Bpm blijft handmatige invoer."
    },
    "data": {
      "cost_type": "import_costs",
      "currency": "EUR",
      "estimatedBpm": 0,
      "rdwCosts": 0,
      "transportCosts": 0,
      "exportCosts": 0,
      "inspectionCosts": 0,
      "plateCosts": 0,
      "otherCosts": 0
    }
  },
  {
    "id": "nl.mortgage.annuity",
    "type": "annuity_formula",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Annuïteitsformule hypotheek"
    },
    "description": {
      "nl-NL": "De formule voor de berekening van maandlasten bij een annuïtaire hypotheek."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "internal",
      "last_review": "2026-06-29",
      "name": "calculatieloket"
    },
    "sources": [
      {
        "label": "Calculatieloket.nl — Annuïteitsformule",
        "url": "https://calculatieloket.nl/",
        "authority_level": "internal",
        "domain": "calculatieloket.nl",
        "last_verified": "2026-06-29"
      },
      {
        "label": "Nibud — Budgetvoorlichting",
        "url": "https://www.nibud.nl",
        "authority_level": "semi_official",
        "domain": "nibud.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.hypotheek-calculator",
        "description": "Gebruikt door de Hypotheek Calculator voor maandlasten."
      }
    ],
    "used_by": [
      "calculator.hypotheek-calculator"
    ],
    "version": "1.0",
    "tags": [
      "mortgage",
      "formula",
      "annuity",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De formule beschrijft de relatie tussen leningbedrag, rente en looptijd. De daadwerkelijke berekening vindt plaats in de Calculation Engine."
    },
    "data": {
      "formula_name": "annuity",
      "parameters": [
        {
          "name": "principal",
          "type": "money",
          "description": "Leningbedrag"
        },
        {
          "name": "monthly_rate",
          "type": "percentage",
          "description": "Maandrente als decimaal"
        },
        {
          "name": "periods",
          "type": "integer",
          "description": "Aantal maanden in de looptijd"
        }
      ],
      "description": {
        "nl-NL": "Maandlast = principal × (monthly_rate × (1 + monthly_rate)^periods) / ((1 + monthly_rate)^periods - 1)"
      }
    }
  },
  {
    "id": "nl.mortgage.formula.2026",
    "type": "mortgage_formula",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Hypotheekformule 2026"
    },
    "description": {
      "nl-NL": "Parameters voor de hypotheekindicatie in 2026. Bevat de inkomensfactor-formule, de hypotheekrenteaftrekpercentage en de minimale inkomensfactor."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "semi_official",
      "last_review": "2026-06-30",
      "name": "Nibud / Belastingdienst"
    },
    "sources": [
      {
        "label": "Nibud — Budgetvoorlichting",
        "url": "https://www.nibud.nl",
        "authority_level": "semi_official",
        "domain": "nibud.nl",
        "last_verified": "2026-06-30"
      },
      {
        "label": "Belastingdienst — Hypotheekrenteaftrek",
        "url": "https://www.belastingdienst.nl",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.hypotheek-calculator",
        "description": "Gebruikt door de Hypotheek Calculator voor de maximale hypotheek, maandlasten en netto maandlasten."
      }
    ],
    "used_by": [
      "calculator.hypotheek-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "mortgage",
      "formula",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De inkomensfactor is max(3.5, 5.8 - rente * 0.28). Het hypotheekrenteaftrekpercentage voor 2026 is 37.56%. De waarden komen overeen met de huidige inline hypotheekcalculator."
    },
    "data": {
      "year": 2026,
      "interest_deduction_rate": 0.3756,
      "min_income_factor": 3.5,
      "income_factor_base": 5.8,
      "income_factor_rate_multiplier": 0.28
    }
  },
  {
    "id": "nl.payroll.special-remuneration.2027",
    "type": "special_remuneration",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Bijzondere beloningen 2027 — witte tabel"
    },
    "description": {
      "nl-NL": "Witte tabel bijzondere beloningen 2027 (Nederland, Standaard) voor werknemers jonger dan de AOW-leeftijd."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "Belastingdienst"
    },
    "sources": [
      {
        "label": "Witte tabel bijzondere beloning 2027 (pdf)",
        "url": "https://download.belastingdienst.nl/belastingdienst/dl/rekenhulpen/loonheffing/2027/v01/pdf/wit_bb_nl_std_20270101.pdf",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Belastingdienst — Loonheffingen 2027",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/berichten/nieuws/tarieven-bedragen-percentages-loonheffingen-2027",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Rijksoverheid — Vakantiegeld",
        "url": "https://www.rijksoverheid.nl/themas/werk/vakantiedagen-en-vakantiegeld/vakantiegeld/vraag-en-antwoord/vakantiedagen-en-vakantiegeld/hoe-hoog-is-mijn-vakantiegeld",
        "authority_level": "official",
        "domain": "rijksoverheid.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.vakantiegeld-2027",
        "description": "Gebruikt door de Vakantiegeld 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.vakantiegeld-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "payroll",
      "special_remuneration",
      "bijzondere_beloning",
      "vakantiegeld",
      "2027",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Witte tabel bijzondere beloningen 2027 (Nederland, Standaard), kolom 'Jonger dan de AOW-leeftijd'. De loonheffing over een bijzondere beloning wordt berekend als bijzondere beloning x tarief. Zonder loonheffingskorting geldt het standaardtarief. Met loonheffingskorting telt u het verrekeningspercentage op bij het standaardtarief. Het verrekeningspercentage is negatief bij lage jaarlonen (de loonheffingskorting verlaagt het tarief) en positief in het afbouwtraject van de loonheffingskorting. Het jaarloon bijzondere beloningen is het loon op jaarbasis inclusief regulier vakantiegeld, exclusief de bijzondere beloning zelf. AOW-situaties en de alleenstaandeouderenkorting zijn bewust niet opgenomen.\n"
    },
    "data": {
      "currency": "EUR",
      "period": "year",
      "default_vacation_pay_percentage": 8,
      "standard_rate": [
        {
          "up_to": 39338,
          "rate": 0.3584
        },
        {
          "up_to": 80820,
          "rate": 0.3802
        },
        {
          "up_to": null,
          "rate": 0.495
        }
      ],
      "standard_rate_with_lhk": [
        {
          "up_to": 11478,
          "rate": 0
        },
        {
          "up_to": 39338,
          "rate": 0.3584
        },
        {
          "up_to": 80820,
          "rate": 0.3802
        },
        {
          "up_to": null,
          "rate": 0.495
        }
      ],
      "settlement_rate_loonheffingskorting": [
        {
          "up_to": 11478,
          "rate": 0
        },
        {
          "up_to": 13434,
          "rate": -0.0827
        },
        {
          "up_to": 24876,
          "rate": -0.303
        },
        {
          "up_to": 30911,
          "rate": -0.0187
        },
        {
          "up_to": 47785,
          "rate": 0.0447
        },
        {
          "up_to": 80820,
          "rate": 0.1285
        },
        {
          "up_to": 147680,
          "rate": 0.0651
        },
        {
          "up_to": null,
          "rate": 0
        }
      ]
    }
  },
  {
    "id": "nl.payroll.withholding.monthly.2027",
    "type": "payroll_withholding",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Loonheffing per maand 2027 — witte maandloontabel"
    },
    "description": {
      "nl-NL": "Witte maandloontabel loonbelasting/premie volksverzekeringen 2027 (Nederland, Standaard) voor werknemers jonger dan de AOW-leeftijd."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "Belastingdienst"
    },
    "sources": [
      {
        "label": "Witte maandloontabel 2027 (pdf)",
        "url": "https://download.belastingdienst.nl/belastingdienst/dl/rekenhulpen/loonheffing/2027/v01/pdf/wit_mnd_nl_std_20270101.pdf",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Rekenvoorschriften geautomatiseerde loonadministratie",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/themaoverstijgend/brochures_en_publicaties/rekenvoorschriften-voor-de-geautomatiseerde-loonadministratie",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      },
      {
        "label": "Belastingdienst — Hulpmiddel loonbelastingtabellen",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/content/hulpmiddel-loonbelastingtabellen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.loonheffing-2027",
        "description": "Gebruikt door de Loonheffing 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.loonheffing-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "payroll",
      "withholding",
      "loonheffing",
      "witte_maandloontabel",
      "2027",
      "netherlands",
      "engine_parameters"
    ],
    "notes": {
      "nl-NL": "Witte maandloontabel 2027 (Nederland, Standaard), kolommen 'Jonger dan de AOW-leeftijd': loonheffing zonder loonheffingskorting, loonheffing met loonheffingskorting en verrekende arbeidskorting. De tabel telt 2.535 tabellonen van € 4,50 tot € 11.407,50 in stappen van € 4,50. Het fiscale maandloon wordt naar beneden afgerond op een veelvoud van € 4,50. Onder het laagste tabelloon van € 4,50 is de inhouding nihil. Boven het hoogste tabelloon van € 11.407,50 geldt het tarief van de hoogste schijf (49,50%) over het verschil, afgerond op centen in het voordeel van de werknemer. AOW-situaties en de alleenstaandeouderenkorting zijn bewust niet opgenomen. De tabel is machine-leesbaar geïmporteerd uit de officiële pdf (69 pagina's) en wordt in de testen op volledigheid gecontroleerd (2.535 rijen, eerste en laatste rij, geen gaten).\n"
    },
    "data": {
      "currency": "EUR",
      "period": "month",
      "step_cents": 450,
      "min_loon_cents": 450,
      "max_loon_cents": 1140750,
      "highest_bracket_rate": 0.495,
      "source_sha256": "2ee136af7d649ef19f1442cc60f9eba94acdbbc8edde6f239ce4d680750e033e",
      "table_sha256": "7706311658cde324700dfb3b46ae2501d458d0f9b86d88ab5c4c5a11bacf1d26",
      "table_ref": "nl.payroll.withholding.monthly.2027"
    }
  },
  {
    "id": "nl.tax.ahk.2026",
    "type": "tax_credit",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Algemene heffingskorting 2026"
    },
    "description": {
      "nl-NL": "Algemene heffingskorting voor 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Algemene heffingskorting 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2026",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.salaris-calculator",
        "description": "Gebruikt door de Salaris Calculator."
      },
      {
        "relation": "used_by",
        "target": "calculator.bruto-netto-2026",
        "description": "Gebruikt door Bruto Netto 2026."
      },
      {
        "relation": "used_by",
        "target": "calculator.zzp-calculator",
        "description": "Gebruikt door de ZZP Calculator."
      }
    ],
    "used_by": [
      "calculator.salaris-calculator",
      "calculator.bruto-netto-2026",
      "calculator.zzp-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "tax_credit",
      "ahk",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De algemene heffingskorting wordt afgebouwd vanaf een inkomen van € 29.736 en is nul vanaf € 78.427."
    },
    "data": {
      "credit_type": "general_tax_credit",
      "currency": "EUR",
      "max": 3115,
      "phase_out": {
        "threshold": 29736,
        "rate": 0.06398
      },
      "cut_off": 78427
    }
  },
  {
    "id": "nl.tax.ahk.2027",
    "type": "tax_credit",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Algemene heffingskorting 2027"
    },
    "description": {
      "nl-NL": "Algemene heffingskorting voor 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-12-28",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Algemene heffingskorting 2027",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/algemene_heffingskorting/tabel-algemene-heffingskorting-2027",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-28"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.bruto-netto-2027",
        "description": "Gebruikt door Bruto Netto 2027."
      }
    ],
    "used_by": [
      "calculator.bruto-netto-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "tax",
      "tax_credit",
      "ahk",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De algemene heffingskorting wordt afgebouwd vanaf een inkomen van € 30.910 en is nul vanaf € 80.820."
    },
    "data": {
      "credit_type": "general_tax_credit",
      "currency": "EUR",
      "max": 3164,
      "phase_out": {
        "threshold": 30910,
        "rate": 0.0634
      },
      "cut_off": 80820
    }
  },
  {
    "id": "nl.tax.ak.2026",
    "type": "tax_credit",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Arbeidskorting 2026"
    },
    "description": {
      "nl-NL": "Arbeidskorting voor 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Arbeidskorting 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2026",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.salaris-calculator",
        "description": "Gebruikt door de Salaris Calculator."
      },
      {
        "relation": "used_by",
        "target": "calculator.bruto-netto-2026",
        "description": "Gebruikt door Bruto Netto 2026."
      },
      {
        "relation": "used_by",
        "target": "calculator.zzp-calculator",
        "description": "Gebruikt door de ZZP Calculator."
      }
    ],
    "used_by": [
      "calculator.salaris-calculator",
      "calculator.bruto-netto-2026",
      "calculator.zzp-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "tax_credit",
      "ak",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De arbeidskorting wordt afgebouwd vanaf een inkomen van € 45.592."
    },
    "data": {
      "credit_type": "labour_tax_credit",
      "currency": "EUR",
      "max": 5685,
      "brackets": [
        {
          "up_to": 11965,
          "rate": 0.08324
        },
        {
          "up_to": 25845,
          "base": 996,
          "rate": 0.31009
        },
        {
          "up_to": 45592,
          "base": 5300,
          "rate": 0.0195
        },
        {
          "up_to": 132920,
          "base": 5685,
          "rate": -0.0651
        },
        {
          "up_to": null,
          "base": 0,
          "rate": 0
        }
      ]
    }
  },
  {
    "id": "nl.tax.ak.2027",
    "type": "tax_credit",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Arbeidskorting 2027"
    },
    "description": {
      "nl-NL": "Arbeidskorting voor 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-12-28",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Arbeidskorting 2027",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/heffingskortingen/arbeidskorting/tabel-arbeidskorting-2027",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-28"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.bruto-netto-2027",
        "description": "Gebruikt door Bruto Netto 2027."
      }
    ],
    "used_by": [
      "calculator.bruto-netto-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "tax",
      "tax_credit",
      "ak",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De arbeidskorting wordt afgebouwd vanaf een inkomen van € 47.784."
    },
    "data": {
      "credit_type": "labour_tax_credit",
      "currency": "EUR",
      "max": 5791,
      "brackets": [
        {
          "up_to": 12438,
          "rate": 0.08273
        },
        {
          "up_to": 26865,
          "base": 1029,
          "rate": 0.30297
        },
        {
          "up_to": 47784,
          "base": 5400,
          "rate": 0.01869
        },
        {
          "up_to": 136740,
          "base": 5791,
          "rate": -0.0651
        },
        {
          "up_to": null,
          "base": 0,
          "rate": 0
        }
      ]
    }
  },
  {
    "id": "nl.tax.box1.2026",
    "type": "tax_bracket",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Box 1 inkomstenbelasting 2026"
    },
    "description": {
      "nl-NL": "Inkomstenbelastingschijven voor 2026 voor personen onder de AOW-leeftijd."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Box 1 tarieven",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.salaris-calculator",
        "description": "Gebruikt door de Salaris Calculator."
      },
      {
        "relation": "used_by",
        "target": "calculator.bruto-netto-2026",
        "description": "Gebruikt door Bruto Netto 2026."
      },
      {
        "relation": "used_by",
        "target": "calculator.zzp-calculator",
        "description": "Gebruikt door de ZZP Calculator."
      }
    ],
    "used_by": [
      "calculator.salaris-calculator",
      "calculator.bruto-netto-2026",
      "calculator.zzp-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "tax",
      "box1",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "Tarieven gelden voor personen die de AOW-leeftijd nog niet hebben bereikt."
    },
    "data": {
      "year": 2026,
      "currency": "EUR",
      "applies_to": "income_under_aow_age",
      "brackets": [
        {
          "up_to": 38883,
          "rate": 0.3575
        },
        {
          "up_to": 78426,
          "rate": 0.3756
        },
        {
          "up_to": null,
          "rate": 0.495
        }
      ]
    }
  },
  {
    "id": "nl.tax.box1.2027",
    "type": "tax_bracket",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Box 1 inkomstenbelasting 2027"
    },
    "description": {
      "nl-NL": "Inkomstenbelastingschijven voor 2027 voor personen onder de AOW-leeftijd."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-12-28",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Box 1 tarieven",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/inkomstenbelasting/heffingskortingen_boxen_tarieven/boxen_en_tarieven/box_1/box_1",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-12-28"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.bruto-netto-2027",
        "description": "Gebruikt door Bruto Netto 2027."
      }
    ],
    "used_by": [
      "calculator.bruto-netto-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "tax",
      "box1",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "Tarieven gelden voor personen die de AOW-leeftijd nog niet hebben bereikt."
    },
    "data": {
      "year": 2027,
      "currency": "EUR",
      "applies_to": "income_under_aow_age",
      "brackets": [
        {
          "up_to": 39337,
          "rate": 0.3584
        },
        {
          "up_to": 80819,
          "rate": 0.3802
        },
        {
          "up_to": null,
          "rate": 0.495
        }
      ]
    }
  },
  {
    "id": "nl.tax.rate_adjustment.2027",
    "type": "rate_adjustment",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Tariefsaanpassing aftrekposten 2027"
    },
    "description": {
      "nl-NL": "Afbouw tarief aftrekposten bij een hoog inkomen (tariefsaanpassing) in 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Afbouw tarief aftrekposten bij een hoog inkomen",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/nl/aftrek-en-kortingen/content/afbouw-tarief-aftrekposten-bij-hoog-inkomen",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-uurtarief-2027",
        "description": "Gebruikt door de ZZP-uurtarief 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-uurtarief-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "tax",
      "rate_adjustment",
      "tariefsaanpassing",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "Bij een inkomen uit werk en woning (zonder aftrekposten) boven € 80.819 geldt in 2027 een tariefsaanpassing van 11,48%. Daardoor leveren de ondernemersaftrek en de mkb-winstvrijstelling in de hoogste belastingschijf maximaal 38,02% belastingvoordeel op in plaats van 49,50%.\n"
    },
    "data": {
      "adjustment_type": "high_income_deduction_cap",
      "percentage": 0.1148,
      "threshold": 80819,
      "capped_rate": 0.3802,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.vat.standard",
    "type": "vat_rate",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Standaard BTW-tarieven Nederland"
    },
    "description": {
      "nl-NL": "De standaard BTW-tarieven voor Nederland in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2026-06-29",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — BTW-tarief",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/btw_berekenen_aan_uw_klanten/btw_berekenen/btw_tarief/btw_tarief",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-29"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.btw-calculator",
        "description": "Gebruikt door de BTW Calculator."
      },
      {
        "relation": "used_by",
        "target": "calculator.btw-terugrekenen",
        "description": "Gebruikt door BTW Terugrekenen."
      },
      {
        "relation": "used_by",
        "target": "calculator.btw-inclusief-exclusief",
        "description": "Gebruikt door BTW Inclusief/Exclusief."
      }
    ],
    "used_by": [
      "calculator.btw-calculator",
      "calculator.btw-terugrekenen",
      "calculator.btw-inclusief-exclusief"
    ],
    "version": "2026-01-01",
    "tags": [
      "vat",
      "tax",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "Het nultarief (0%) is alleen van toepassing op specifieke goederen en diensten."
    },
    "data": {
      "default_rate": 21,
      "currency": "EUR",
      "rates": [
        {
          "value": 21,
          "label": "hoog tarief",
          "category": "standard"
        },
        {
          "value": 9,
          "label": "laag tarief",
          "category": "reduced"
        },
        {
          "value": 0,
          "label": "nultarief",
          "category": "zero"
        }
      ]
    }
  },
  {
    "id": "nl.zzp.health_insurance_contribution.2027",
    "type": "health_insurance_contribution",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Inkomensafhankelijke bijdrage Zvw 2027"
    },
    "description": {
      "nl-NL": "Inkomensafhankelijke bijdrage Zorgverzekeringswet (Zvw) voor zelfstandigen in 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Fiscale informatie 2027, inkomensafhankelijke bijdrage Zvw",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/inkomensafhankelijke_bijdrage_zorgverzekeringswet",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-uurtarief-2027",
        "description": "Gebruikt door de ZZP-uurtarief 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-uurtarief-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "zzp",
      "health_insurance_contribution",
      "zvw",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De inkomensafhankelijke bijdrage Zvw bedraagt in 2027 5,02% van het bijdrage-inkomen, met een maximumbijdrage-inkomen van € 82.543. Voor de ondersteunde doelgroep is het bijdrage-inkomen de belastbare winst na ondernemersaftrek en mkb-winstvrijstelling, begrensd op minimaal € 0.\n"
    },
    "data": {
      "contribution_type": "health_insurance",
      "rate": 0.0502,
      "max_income": 82543,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.zzp.mkb_profit_exemption.2026",
    "type": "profit_exemption",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "MKB-winstvrijstelling 2026"
    },
    "description": {
      "nl-NL": "MKB-winstvrijstelling voor ondernemers in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "ondernemersplein"
    },
    "sources": [
      {
        "label": "Ondernemersplein — MKB-winstvrijstelling",
        "url": "https://ondernemersplein.overheid.nl/subsidies-en-regelingen/mkb-winstvrijstelling/",
        "authority_level": "official",
        "domain": "ondernemersplein.overheid.nl",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-calculator",
        "description": "Gebruikt door de ZZP Calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "zzp",
      "profit_exemption",
      "mkb",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De MKB-winstvrijstelling bedraagt in 2026 12,70% van de winst na ondernemersaftrek."
    },
    "data": {
      "exemption_type": "mkb",
      "rate": 0.127,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.zzp.mkb_profit_exemption.2027",
    "type": "profit_exemption",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "MKB-winstvrijstelling 2027"
    },
    "description": {
      "nl-NL": "MKB-winstvrijstelling voor ondernemers in 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Fiscale informatie 2027, ondernemersaftrek en investeringsaftrek",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-uurtarief-2027",
        "description": "Gebruikt door de ZZP-uurtarief 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-uurtarief-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "zzp",
      "profit_exemption",
      "mkb",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De MKB-winstvrijstelling bedraagt in 2027 12,70% van de winst na aftrek van de ondernemersaftrek. De vrijstelling wordt berekend na de ondernemersaftrek.\n"
    },
    "data": {
      "exemption_type": "mkb",
      "rate": 0.127,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.zzp.self_employed_deduction.2026",
    "type": "entrepreneur_deduction",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Zelfstandigenaftrek 2026"
    },
    "description": {
      "nl-NL": "Zelfstandigenaftrek voor ondernemers in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Zelfstandigenaftrek 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/ondernemersaftrek-2026/zelfstandigenaftrek-2026",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-calculator",
        "description": "Gebruikt door de ZZP Calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "zzp",
      "entrepreneur_deduction",
      "self_employed",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De zelfstandigenaftrek bedraagt in 2026 €1.200. Het belastingvoordeel is beperkt tot 37,56%."
    },
    "data": {
      "deduction_type": "self_employed",
      "amount": 1200,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.zzp.self_employed_deduction.2027",
    "type": "entrepreneur_deduction",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Zelfstandigenaftrek 2027"
    },
    "description": {
      "nl-NL": "Zelfstandigenaftrek voor ondernemers in 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Fiscale informatie 2027, ondernemersaftrek en investeringsaftrek",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-uurtarief-2027",
        "description": "Gebruikt door de ZZP-uurtarief 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-uurtarief-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "zzp",
      "entrepreneur_deduction",
      "self_employed",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De zelfstandigenaftrek bedraagt in 2027 € 900 (€ 450 bij AOW-leeftijd). De aftrek kan niet hoger zijn dan de winst vóór ondernemersaftrek, tenzij de startersaftrek wordt toegepast: dan vervalt de winstbegrenzing en geldt de volledige zelfstandigenaftrek. Het niet-gerealiseerde deel kan als niet-gerealiseerde zelfstandigenaftrek worden doorgeschoven. Voorwaarde is onder meer het urencriterium van 1.225 uur per kalenderjaar en ondernemer zijn voor de inkomstenbelasting.\n"
    },
    "data": {
      "deduction_type": "self_employed",
      "amount": 900,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.zzp.starter_deduction.2026",
    "type": "entrepreneur_deduction",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Startersaftrek 2026"
    },
    "description": {
      "nl-NL": "Startersaftrek voor beginnende ondernemers in 2026."
    },
    "status": "active",
    "effective_from": "2026-01-01",
    "effective_until": "2026-12-31",
    "authority": {
      "level": "official",
      "last_review": "2026-06-30",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Startersaftrek 2026",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/winst/inkomstenbelasting/veranderingen-inkomstenbelasting-2026/ondernemersaftrek-2026/zelfstandigenaftrek-2026",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2026-06-30"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-calculator",
        "description": "Gebruikt door de ZZP Calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-calculator"
    ],
    "version": "2026-01-01",
    "tags": [
      "zzp",
      "entrepreneur_deduction",
      "starter",
      "2026",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De startersaftrek bedraagt in 2026 €2.123 en is een verhoging van de zelfstandigenaftrek."
    },
    "data": {
      "deduction_type": "starter",
      "amount": 2123,
      "currency": "EUR"
    }
  },
  {
    "id": "nl.zzp.starter_deduction.2027",
    "type": "entrepreneur_deduction",
    "country": "NL",
    "locale": "nl-NL",
    "title": {
      "nl-NL": "Startersaftrek 2027"
    },
    "description": {
      "nl-NL": "Startersaftrek voor beginnende ondernemers in 2027."
    },
    "status": "active",
    "effective_from": "2027-01-01",
    "effective_until": null,
    "authority": {
      "level": "official",
      "last_review": "2027-01-01",
      "name": "belastingdienst"
    },
    "sources": [
      {
        "label": "Belastingdienst — Fiscale informatie 2027, ondernemersaftrek en investeringsaftrek",
        "url": "https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2027/ondernemersaftrek_en_investeringsaftrek",
        "authority_level": "official",
        "domain": "belastingdienst.nl",
        "last_verified": "2027-01-01"
      }
    ],
    "relationships": [
      {
        "relation": "used_by",
        "target": "calculator.zzp-uurtarief-2027",
        "description": "Gebruikt door de ZZP-uurtarief 2027 calculator."
      }
    ],
    "used_by": [
      "calculator.zzp-uurtarief-2027"
    ],
    "version": "2027-01-01",
    "tags": [
      "zzp",
      "entrepreneur_deduction",
      "starter",
      "2027",
      "netherlands"
    ],
    "notes": {
      "nl-NL": "De startersaftrek is in 2027 sterk afgebouwd naar € 10 (€ 5 bij AOW-leeftijd) en wordt opgeteld bij de zelfstandigenaftrek. De zelfstandigenaftrek en de startersaftrek samen kunnen hoger zijn dan de winst; dan ontstaat een verlies.\n"
    },
    "data": {
      "deduction_type": "starter",
      "amount": 10,
      "currency": "EUR"
    }
  }
] satisfies KnowledgeObject[];
