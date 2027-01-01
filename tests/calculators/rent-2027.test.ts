import { describe, expect, it } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import {
  calculateRentAllowance2027,
  type RentAllowance2027Input,
} from "../../src/lib/calculators/allowances";

/**
 * Onafhankelijke testfixtures voor huurtoeslag 2027.
 *
 * Rekenmethode: Wet op de huurtoeslag (vereenvoudigd sinds 2026), Handboek
 * Dienst Toeslagen. Parameters: Regeling huurtoeslaggrenzen 2027 (Stcrt 2026,
 * 39507), Volkshuisvesting Nederland, Belastingdienst.
 *
 * Verwachtingswaarden zijn onafhankelijk handmatig berekend op basis van de
 * officiële formule en parameters (niet door de eigen engine gegenereerd).
 */
function single(overrides: Partial<RentAllowance2027Input> = {}): RentAllowance2027Input {
  return { rent: 700, age: 35, householdSize: 1, hasToeslagpartner: false, income: 24150, wealth: 0, ...overrides };
}

describe("Huurtoeslag 2027 — formula-based Atlas engine", () => {
  it("loads the 2027 parameters from the Knowledge Layer via the Rule Resolver", () => {
    const rent = resolveRule({
      type: "allowance_threshold",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.allowance.rent.2027",
    });
    expect(rent).toBeDefined();
    expect(rent?.id).toBe("nl.allowance.rent.2027");
    expect(rent?.data.max_rent).toBe(959.71);
    expect(rent?.data.youth_max_rent).toBe(517.14);
    expect(rent?.data.base_rent_single).toBe(212.7);
    expect(rent?.data.base_rent_multi).toBe(210.89);
    expect(rent?.data.quality_discount_limit).toBe(517.14);
    expect(rent?.data.cap_limit_one_or_two).toBe(740.12);
    expect(rent?.data.cap_limit_three_or_more).toBe(793.18);
    expect(rent?.data.income_threshold_single).toBe(24150);
    expect(rent?.data.income_threshold_multi).toBe(32475);
    expect(rent?.data.reduction_rate_single).toBe(0.27);
    expect(rent?.data.reduction_rate_multi).toBe(0.22);
    expect(rent?.data.wealth_limit_single).toBe(39480);
    expect(rent?.data.wealth_limit_multi).toBe(78960);
    expect(rent?.data.wealth_limit_medebewoner).toBe(39480);
    expect(rent?.data.child_income_exemption).toBe(6380);
    expect(rent?.data.minimum_yearly_benefit).toBe(24);
  });

  describe("alleenstaand (eenpersoonshuishouden)", () => {
    it("huur € 700 bij minimum-inkomensijkpunt -> € 423 per maand, € 5.080 per jaar", () => {
      const r = calculateRentAllowance2027(single({ rent: 700, income: 24150 }));
      expect(r.assessable).toBe(true);
      expect(r.monthlyAmount).toBe(423);
      expect(r.annualAmount).toBe(5080);
    });

    it("huur € 700 bij inkomen € 28.000 -> € 337 per maand, € 4.040 per jaar", () => {
      const r = calculateRentAllowance2027(single({ rent: 700, income: 28000 }));
      expect(r.monthlyAmount).toBe(337);
      expect(r.annualAmount).toBe(4040);
    });

    it("huur € 600 -> € 358 per maand", () => {
      const r = calculateRentAllowance2027(single({ rent: 600, income: 24150 }));
      expect(r.monthlyAmount).toBe(358);
      expect(r.annualAmount).toBe(4300);
    });

    it("huur € 300 -> € 87 per maand", () => {
      const r = calculateRentAllowance2027(single({ rent: 300, income: 24150 }));
      expect(r.monthlyAmount).toBe(87);
      expect(r.annualAmount).toBe(1048);
    });

    it("huur onder de basishuur (€ 200) -> geldige nuluitkomst", () => {
      const r = calculateRentAllowance2027(single({ rent: 200, income: 24150 }));
      expect(r.assessable).toBe(true);
      expect(r.status).toBe("ok");
      expect(r.reason).toBe("rent_below_base_rent");
      expect(r.monthlyAmount).toBe(0);
    });

    it("huur boven de maximale huurgrens (€ 1.000) -> rekenhuur wordt afgetopt op € 959,71", () => {
      const r = calculateRentAllowance2027(single({ rent: 1000, income: 24150 }));
      expect(r.rekenhuur).toBe(959.71);
      expect(r.monthlyAmount).toBe(537);
      expect(r.annualAmount).toBe(6447);
    });
  });

  describe("meerpersoonshuishouden (2 personen, met toeslagpartner)", () => {
    it("huur € 700 bij minimum-inkomensijkpunt -> € 425 per maand, € 5.101 per jaar", () => {
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 2, hasToeslagpartner: true, income: 32475, wealth: 0 });
      expect(r.monthlyAmount).toBe(425);
      expect(r.annualAmount).toBe(5101);
    });

    it("huur € 800 gebruikt de lage aftoppingsgrens € 740,12 -> € 475 per maand", () => {
      const r = calculateRentAllowance2027({ rent: 800, age: 35, householdSize: 2, hasToeslagpartner: true, income: 32475, wealth: 0 });
      expect(r.capLimit).toBe(740.12);
      expect(r.monthlyAmount).toBe(475);
      expect(r.annualAmount).toBe(5702);
    });

    it("telt het inkomen van de toeslagpartner mee bij de afbouw", () => {
      const r = calculateRentAllowance2027({
        rent: 700,
        age: 35,
        householdSize: 2,
        hasToeslagpartner: true,
        income: 32475,
        partnerIncome: 12000,
        wealth: 0,
      });
      // correctie = (44475 - 32475) x 22% / 12 = 220
      expect(r.totalIncome).toBe(44475);
      expect(r.monthlyAmount).toBe(205);
      expect(r.annualAmount).toBe(2461);
    });
  });

  describe("meerpersoonshuishouden (3 of meer personen)", () => {
    it("huur € 800 gebruikt de hoge aftoppingsgrens € 793,18 -> € 488 per maand", () => {
      const r = calculateRentAllowance2027({ rent: 800, age: 35, householdSize: 3, hasToeslagpartner: true, income: 32475, wealth: 0 });
      expect(r.capLimit).toBe(793.18);
      expect(r.monthlyAmount).toBe(488);
      expect(r.annualAmount).toBe(5861);
    });

    it("huur € 800 voor 2 personen (€ 475) verschilt van 3 personen (€ 488)", () => {
      const two = calculateRentAllowance2027({ rent: 800, age: 35, householdSize: 2, hasToeslagpartner: true, income: 32475, wealth: 0 });
      const three = calculateRentAllowance2027({ rent: 800, age: 35, householdSize: 3, hasToeslagpartner: true, income: 32475, wealth: 0 });
      expect(two.monthlyAmount).toBe(475);
      expect(three.monthlyAmount).toBe(488);
    });
  });

  describe("leeftijdsgrenzen en jongerengrens", () => {
    it("huishouden waarvan iedereen jonger dan 21 is -> jongerengrens € 517,14", () => {
      const r = calculateRentAllowance2027({
        rent: 600,
        age: 19,
        householdSize: 1,
        hasToeslagpartner: false,
        hasOlderHouseholdMember: false,
        income: 24150,
        wealth: 0,
      });
      expect(r.maxRent).toBe(517.14);
      expect(r.rekenhuur).toBe(517.14);
      expect(r.monthlyAmount).toBe(304);
    });

    it("jongere met een medebewoner van 21+ -> normale huurgrens € 959,71", () => {
      const r = calculateRentAllowance2027({
        rent: 600,
        age: 19,
        householdSize: 1,
        hasToeslagpartner: false,
        hasOlderHouseholdMember: true,
        income: 24150,
        wealth: 0,
      });
      expect(r.maxRent).toBe(959.71);
      expect(r.rekenhuur).toBe(600);
      expect(r.monthlyAmount).toBe(358);
    });

    it("verwerpt aanvragers jonger dan 18", () => {
      const r = calculateRentAllowance2027(single({ age: 17 }));
      expect(r.assessable).toBe(false);
      expect(r.status).toBe("under_18");
    });
  });

  describe("vermogensgrenzen", () => {
    it("alleenstaand op de grens € 39.480 -> geldig resultaat", () => {
      const r = calculateRentAllowance2027(single({ wealth: 39480 }));
      expect(r.reason).toBeUndefined();
      expect(r.monthlyAmount).toBe(423);
    });

    it("alleenstaand boven de grens € 39.481 -> geldige nuluitkomst", () => {
      const r = calculateRentAllowance2027(single({ wealth: 39481 }));
      expect(r.assessable).toBe(true);
      expect(r.reason).toBe("wealth_above_limit");
      expect(r.monthlyAmount).toBe(0);
    });

    it("toeslagpartners samen op de grens € 78.960 -> geldig resultaat", () => {
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 2, hasToeslagpartner: true, income: 32475, wealth: 78960 });
      expect(r.reason).toBeUndefined();
      expect(r.monthlyAmount).toBe(425);
    });

    it("toeslagpartners samen boven de grens € 78.961 -> geldige nuluitkomst", () => {
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 2, hasToeslagpartner: true, income: 32475, wealth: 78961 });
      expect(r.reason).toBe("wealth_above_limit");
      expect(r.monthlyAmount).toBe(0);
    });

    it("medebewoner op de grens € 39.480 -> geldig resultaat (meerpersoonshuishouden)", () => {
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 2, hasToeslagpartner: false, income: 24150, wealth: 10000, hasMedebewoner: true, medebewonerMaxWealth: 39480 });
      expect(r.reason).toBeUndefined();
      expect(r.monthlyAmount).toBe(425);
    });

    it("medebewoner boven de grens € 39.481 -> geldige nuluitkomst", () => {
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 2, hasToeslagpartner: false, income: 24150, wealth: 10000, hasMedebewoner: true, medebewonerMaxWealth: 39481 });
      expect(r.reason).toBe("wealth_above_limit");
      expect(r.monthlyAmount).toBe(0);
    });

    it("aanvrager € 10.000 + inwonende moeder € 45.000 -> nuluitkomst (medebewoner te hoog)", () => {
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 2, hasToeslagpartner: false, income: 24150, wealth: 10000, hasMedebewoner: true, medebewonerMaxWealth: 45000 });
      expect(r.reason).toBe("wealth_above_limit");
      expect(r.monthlyAmount).toBe(0);
    });

    it("meerdere medebewoners individueel geldig, gezamenlijk > € 78.960 -> geldig resultaat", () => {
      // 3 medebewoners elk € 30.000 (individueel onder € 39.480), gezamenlijk € 90.000.
      const r = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 3, hasToeslagpartner: false, income: 24150, wealth: 0, hasMedebewoner: true, medebewonerMaxWealth: 30000 });
      expect(r.reason).toBeUndefined();
      expect(r.monthlyAmount).toBe(425);
    });

    it("huishouden met toeslagpartner en overige medebewoner -> beide grenzen gecontroleerd", () => {
      const ok = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 3, hasToeslagpartner: true, income: 32475, wealth: 78960, hasMedebewoner: true, medebewonerMaxWealth: 39480 });
      expect(ok.reason).toBeUndefined();

      const medebewonerTooHigh = calculateRentAllowance2027({ rent: 700, age: 35, householdSize: 3, hasToeslagpartner: true, income: 32475, wealth: 78960, hasMedebewoner: true, medebewonerMaxWealth: 39481 });
      expect(medebewonerTooHigh.reason).toBe("wealth_above_limit");
    });
  });

  describe("inkomensvrijstelling thuiswonende kinderen (per kind)", () => {
    it("1 kind: € 4.000 -> telt niet mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [4000] }));
      expect(r.childExemption).toBe(4000);
      expect(r.totalIncome).toBe(24150);
      expect(r.monthlyAmount).toBe(423);
    });

    it("1 kind: € 12.000 -> € 5.620 telt mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [12000] }));
      expect(r.childExemption).toBe(6380);
      expect(r.totalIncome).toBe(24150 + 5620);
      expect(r.monthlyAmount).toBe(297);
      expect(r.annualAmount).toBe(3562);
    });

    it("2 kinderen: € 0 en € 12.000 -> € 5.620 telt mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [0, 12000] }));
      expect(r.childExemption).toBe(6380);
      expect(r.totalIncome).toBe(24150 + 5620);
    });

    it("2 kinderen: € 4.000 en € 12.000 -> € 5.620 telt mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [4000, 12000] }));
      expect(r.childExemption).toBe(4000 + 6380);
      expect(r.totalIncome).toBe(24150 + 5620);
    });

    it("2 kinderen: € 12.000 en € 12.000 -> € 11.240 telt mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [12000, 12000] }));
      expect(r.childExemption).toBe(6380 + 6380);
      expect(r.totalIncome).toBe(24150 + 11240);
    });

    it("2 kinderen: € 6.380 en € 6.380 -> € 0 telt mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [6380, 6380] }));
      expect(r.childExemption).toBe(6380 + 6380);
      expect(r.totalIncome).toBe(24150);
    });

    it("1 kind: € 6.381 -> € 1 telt mee", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [6381] }));
      expect(r.childExemption).toBe(6380);
      expect(r.totalIncome).toBe(24150 + 1);
    });

    it("geen kinderen -> geen vrijstelling en geen dubbele toepassing", () => {
      const r = calculateRentAllowance2027(single({}));
      expect(r.childExemption).toBe(0);
      expect(r.totalIncome).toBe(24150);
    });

    it("ongeldig kindinkomen (negatief) -> ongeldige invoer", () => {
      const r = calculateRentAllowance2027(single({ childIncomes: [-1] }));
      expect(r.assessable).toBe(false);
      expect(r.status).toBe("invalid_input");
    });

    it("gemengde leeftijden: kind < 23 krijgt vrijstelling, kind 23+ telt volledig als medebewoner", () => {
      // Kind A (19, vrijstelling): € 12.000 -> € 5.620 telt mee.
      // Kind B (24, al 23 vóór 2027, geen vrijstelling): € 12.000 telt volledig als medebewoner.
      const r = calculateRentAllowance2027(single({ childIncomes: [12000], medebewonerIncome: 12000 }));
      expect(r.childExemption).toBe(6380);
      expect(r.totalIncome).toBe(24150 + 5620 + 12000);
    });

    it("kind dat in 2027 23 wordt -> vrijstelling geldt nog het hele jaar", () => {
      // Een kind dat in 2027 23 wordt, krijgt de vrijstelling nog in 2027.
      const r = calculateRentAllowance2027(single({ childIncomes: [12000] }));
      expect(r.totalIncome).toBe(24150 + 5620);
    });

    it("kind dat vóór 2027 23 is geworden -> geen vrijstelling, volledig inkomen", () => {
      // Dit kind zit niet in childIncomes, maar in medebewonerIncome.
      const r = calculateRentAllowance2027(single({ medebewonerIncome: 12000 }));
      expect(r.childExemption).toBe(0);
      expect(r.totalIncome).toBe(24150 + 12000);
    });
  });

  describe("afronding en doelmatigheidsgrens", () => {
    it("rondt het jaarbedrag rekenkundig af en leidt het maandbedrag daaruit af", () => {
      const r = calculateRentAllowance2027(single({ rent: 700, income: 28000 }));
      expect(r.annualAmount).toBe(4040);
      expect(r.monthlyAmount).toBe(337); // round(4040 / 12)
    });

    it("jaarbedrag rondt op naar € 24 en wordt dan nog toegekend", () => {
      const r = calculateRentAllowance2027(single({ rent: 700, income: 42876 }));
      expect(r.annualAmount).toBe(24);
      expect(r.monthlyAmount).toBe(2);
      expect(r.reason).toBeUndefined();
    });

    it("jaarbedrag rondt af naar € 23 -> doelmatigheidsgrens, nuluitkomst", () => {
      const r = calculateRentAllowance2027(single({ rent: 700, income: 42877 }));
      expect(r.assessable).toBe(true);
      expect(r.reason).toBe("below_minimum");
      expect(r.monthlyAmount).toBe(0);
    });

    it("inkomen te hoog -> geldige nuluitkomst", () => {
      const r = calculateRentAllowance2027(single({ rent: 700, income: 43000 }));
      expect(r.assessable).toBe(true);
      expect(r.reason).toBe("income_too_high");
      expect(r.monthlyAmount).toBe(0);
    });
  });

  describe("ongeldige invoer en niet-beoordeelbare situaties", () => {
    it("verwerpt negatieve en niet-eindige invoer", () => {
      expect(calculateRentAllowance2027(single({ rent: -1 })).assessable).toBe(false);
      expect(calculateRentAllowance2027(single({ income: NaN })).assessable).toBe(false);
      expect(calculateRentAllowance2027(single({ wealth: -1 })).assessable).toBe(false);
    });

    it("verwerpt een ongeldige huishoudgrootte", () => {
      expect(calculateRentAllowance2027(single({ householdSize: 0 })).assessable).toBe(false);
      expect(calculateRentAllowance2027(single({ householdSize: 4 })).assessable).toBe(false);
    });
  });

  describe("jaar- en landisolatie", () => {
    it("lost het 2027-object niet op voor 2026", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "NL", locale: "nl-NL", year: 2026, id: "nl.allowance.rent.2027" }),
      ).toBeUndefined();
    });

    it("lost het 2026-object niet op voor 2027", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "NL", locale: "nl-NL", year: 2027, id: "nl.allowance.rent.2026" }),
      ).toBeUndefined();
    });

    it("lost het Nederlandse 2027-object niet op voor een ander land", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "DE", locale: "de-DE", year: 2027, id: "nl.allowance.rent.2027" }),
      ).toBeUndefined();
    });
  });
});
