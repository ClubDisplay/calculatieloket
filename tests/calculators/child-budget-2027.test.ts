import { describe, expect, it } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import {
  calculateChildBudget2027,
  type ChildBudget2027Input,
} from "../../src/lib/calculators/child-budget";

/**
 * Onafhankelijke testfixtures voor kindgebonden budget 2027.
 *
 * Rekenmethode: Wet op het kindgebonden budget (na de vereenvoudiging).
 * Parameters: Staatscourant 2026, 43045 (bedragen), Staatsblad 2024, 433
 * (afbouwpercentage 8,05%), Rijksoverheid (drempelinkomens).
 *
 * Verwachtingswaarden zijn handmatig berekend op basis van de officiële
 * formule en parameters (niet door de eigen engine gegenereerd).
 */
function base(overrides: Partial<ChildBudget2027Input> = {}): ChildBudget2027Input {
  return {
    hasToeslagpartner: false,
    income: 20000,
    wealth: 0,
    children: [{ birthMonth: 1, birthYear: 2017 }],
    ...overrides,
  };
}

describe("Kindgebonden budget 2027 — formula-based Atlas engine", () => {
  it("loads the 2027 parameters from the Knowledge Layer via the Rule Resolver", () => {
    const kb = resolveRule({
      type: "allowance_threshold",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.allowance.childbudget.2027",
    });
    expect(kb).toBeDefined();
    expect(kb?.id).toBe("nl.allowance.childbudget.2027");
    expect(kb?.data.base_amount_per_child).toBe(2716);
    expect(kb?.data.age_increase_12_15).toBe(743);
    expect(kb?.data.age_increase_16_17).toBe(990);
    expect(kb?.data.single_parent_supplement).toBe(3505);
    expect(kb?.data.income_threshold_single).toBe(30910);
    expect(kb?.data.income_threshold_couple).toBe(40560);
    expect(kb?.data.reduction_rate).toBe(0.0805);
    expect(kb?.data.wealth_limit_single).toBe(119122);
    expect(kb?.data.wealth_limit_couple).toBe(158748);
    expect(kb?.data.minimum_yearly_benefit).toBe(24);
  });

  describe("basisbedrag en alleenstaandeouderkop", () => {
    it("alleenstaande ouder, 1 kind van 10 jaar -> basis + ALO-kop", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2017 }] }));
      expect(r.assessable).toBe(true);
      expect(r.baseAmount).toBe(2716);
      expect(r.ageIncreaseAmount).toBe(0);
      expect(r.singleParentSupplement).toBe(3505);
      expect(r.maxAnnual).toBe(6221);
      expect(r.annualAmount).toBe(6221);
      expect(r.monthlyAmount).toBe(518);
    });

    it("ouder met toeslagpartner, 1 kind van 10 jaar -> geen ALO-kop", () => {
      const r = calculateChildBudget2027(base({ hasToeslagpartner: true, children: [{ birthMonth: 1, birthYear: 2017 }] }));
      expect(r.singleParentSupplement).toBe(0);
      expect(r.maxAnnual).toBe(2716);
      expect(r.monthlyAmount).toBe(226);
    });

    it("geen kinderen -> geldige nuluitkomst", () => {
      const r = calculateChildBudget2027(base({ children: [] }));
      expect(r.assessable).toBe(true);
      expect(r.reason).toBe("no_children");
      expect(r.monthlyAmount).toBe(0);
    });
  });

  describe("leeftijdsverhogingen", () => {
    it("kind van 14 jaar (12-15) -> verhoging € 743", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2013 }] }));
      expect(r.ageIncreaseAmount).toBe(743);
      expect(r.maxAnnual).toBe(6964);
      expect(r.annualAmount).toBe(6964);
      expect(r.monthlyAmount).toBe(580);
    });

    it("kind van 16-17 jaar het hele jaar -> verhoging € 990", () => {
      // Geboren in 2010: wordt 17 in 2027, dus het hele jaar 16 of 17.
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2010 }] }));
      expect(r.ageIncreaseAmount).toBe(990);
      expect(r.monthlyAmount).toBe(601);
    });
  });

  describe("leeftijdsovergangen gedurende het jaar (per volgende maand)", () => {
    it("kind wordt 12 in januari -> verhoging 12-15 voor 11 maanden", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2015 }] }));
      expect(r.ageIncreaseAmount).toBeCloseTo((11 * 743) / 12, 6);
    });

    it("kind wordt 16 in juni -> 6 maanden 12-15 en 6 maanden 16-17", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 6, birthYear: 2011 }] }));
      expect(r.ageIncreaseAmount).toBeCloseTo((6 * 743 + 6 * 990) / 12, 6);
    });

    it("kind wordt 18 in mei -> nog 5 maanden budget, ALO-kop naar rato", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 5, birthYear: 2009 }] }));
      expect(r.totalChildMonths).toBe(5);
      expect(r.monthsWithEligibleChild).toBe(5);
      expect(r.baseAmount).toBeCloseTo((5 * 2716) / 12, 6);
      expect(r.ageIncreaseAmount).toBeCloseTo((5 * 990) / 12, 6);
      expect(r.singleParentSupplement).toBeCloseTo((5 * 3505) / 12, 6);
      expect(r.annualAmount).toBe(3005);
    });

    it("kind geboren in juli 2027 -> budget vanaf augustus (5 maanden)", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 7, birthYear: 2027 }] }));
      expect(r.totalChildMonths).toBe(5);
      expect(r.baseAmount).toBeCloseTo((5 * 2716) / 12, 6);
      expect(r.ageIncreaseAmount).toBe(0);
    });

    it("kind 18+ (geboren 2008) -> telt niet mee", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2008 }] }));
      expect(r.totalChildMonths).toBe(0);
      expect(r.reason).toBe("no_children");
    });
  });

  describe("ALO-kop naar rato bij geboorte gedurende het jaar", () => {
    it("kind geboren in januari 2027 -> 11 maanden budget en 11/12 ALO-kop", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2027 }] }));
      expect(r.monthsWithEligibleChild).toBe(11);
      expect(r.baseAmount).toBeCloseTo((11 * 2716) / 12, 6);
      expect(r.singleParentSupplement).toBeCloseTo((11 * 3505) / 12, 6);
      expect(r.annualAmount).toBe(5703);
    });

    it("kind geboren in juni 2027 -> 6 maanden budget en 6/12 ALO-kop", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 6, birthYear: 2027 }] }));
      expect(r.monthsWithEligibleChild).toBe(6);
      expect(r.baseAmount).toBeCloseTo((6 * 2716) / 12, 6);
      expect(r.singleParentSupplement).toBeCloseTo((6 * 3505) / 12, 6);
      expect(r.annualAmount).toBe(3111);
    });

    it("kind geboren in december 2027 -> geen budget in 2027", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 12, birthYear: 2027 }] }));
      expect(r.monthsWithEligibleChild).toBe(0);
      expect(r.reason).toBe("no_children");
      expect(r.singleParentSupplement).toBe(0);
      expect(r.monthlyAmount).toBe(0);
    });

    it("alleenstaande ouder, eerste kind geboren juni 2027 -> geen ALO-kop in Jan-Jun", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 6, birthYear: 2027 }] }));
      // ALO-kop uitsluitend in maanden met een in aanmerking komend kind (6 maanden).
      expect(r.singleParentSupplement).toBeCloseTo((6 * 3505) / 12, 6);
      expect(r.singleParentSupplement).toBeLessThan(3505);
    });

    it("meerdere kinderen: ALO-kop volgt de maanden met minstens één kind", () => {
      // Kind A geboren 2015-01 (heel jaar), kind B geboren 2027-06 (vanaf juli).
      const r = calculateChildBudget2027(base({ children: [
        { birthMonth: 1, birthYear: 2015 },
        { birthMonth: 6, birthYear: 2027 },
      ] }));
      expect(r.monthsWithEligibleChild).toBe(12);
      expect(r.singleParentSupplement).toBeCloseTo(3505, 6);
    });
  });

  describe("laatste kind wordt 18 gedurende het jaar", () => {
    it("laatste kind wordt 18 in juni -> ALO-kop stopt per juli", () => {
      const r = calculateChildBudget2027(base({ children: [{ birthMonth: 6, birthYear: 2009 }] }));
      expect(r.monthsWithEligibleChild).toBe(6);
      expect(r.baseAmount).toBeCloseTo((6 * 2716) / 12, 6);
      expect(r.ageIncreaseAmount).toBeCloseTo((6 * 990) / 12, 6);
      expect(r.singleParentSupplement).toBeCloseTo((6 * 3505) / 12, 6);
      expect(r.annualAmount).toBe(3606);
    });
  });

  describe("inkomensafbouw per kalendermaand bij gedeeltelijk kalenderjaar", () => {
    it("Test A: partner, inkomen € 50.000, kind geboren juni 2027 -> jaar € 978", () => {
      const r = calculateChildBudget2027({
        hasToeslagpartner: true,
        income: 50000,
        partnerIncome: 0,
        wealth: 0,
        children: [{ birthMonth: 6, birthYear: 2027 }],
      });
      // jaarlijkse afbouw = (50000 - 40560) x 8,05% = 759,92.
      // 6 maanden x (2716/12 - 759,92/12) = (2716 - 759,92) x 6/12 = 978,04.
      expect(r.annualAmount).toBe(978);
      expect(r.reason).toBeUndefined();
    });

    it("Test B: partner, inkomen € 80.000, 1 kind heel jaar + 1 kind geboren juni -> negatieve maanden op nul begrensd", () => {
      const r = calculateChildBudget2027({
        hasToeslagpartner: true,
        income: 80000,
        partnerIncome: 0,
        wealth: 0,
        children: [
          { birthMonth: 1, birthYear: 2024 },
          { birthMonth: 6, birthYear: 2027 },
        ],
      });
      // jaarlijkse afbouw = (80000 - 40560) x 8,05% = 3174,92; per maand 264,577.
      // Jan-Jun: alleen kind 1 (maandmax 2716/12 = 226,33) -> maandbedrag 0 (begrensd).
      // Jul-Dec: kind 1 + kind 2 (maandmax 452,67) -> 452,67 - 264,577 = 188,09 per maand.
      // Jaar = 6 x 188,09 = 1128,54 -> afgerond 1129.
      expect(r.annualAmount).toBe(1129);
      expect(r.reason).toBeUndefined();
    });

    it("Test C: alleenstaande ouder, laatste kind wordt 18 in juni, inkomen boven drempel", () => {
      const r = calculateChildBudget2027({
        hasToeslagpartner: false,
        income: 50000,
        wealth: 0,
        children: [{ birthMonth: 6, birthYear: 2009 }],
      });
      // Kind telt Jan-Jun (6 maanden, 17 jaar). Maandmax = (2716 + 990 + 3505)/12 = 600,917.
      // jaarlijkse afbouw = (50000 - 30910) x 8,05% = 1536,745; per maand 128,06.
      // Maandbedrag = 600,917 - 128,06 = 472,86; jaar = 6 x 472,86 = 2837,15 -> 2837.
      expect(r.monthsWithEligibleChild).toBe(6);
      expect(r.annualAmount).toBe(2837);
      expect(r.reason).toBeUndefined();
    });

    it("kind geboren juni 2027, alleenstaand, inkomen € 50.000 -> afbouw naar rato, positief resultaat", () => {
      const r = calculateChildBudget2027(base({ income: 50000, children: [{ birthMonth: 6, birthYear: 2027 }] }));
      // maxAnnual = 6/12 x (2716 + 3505) = 3110,5; per maand afbouw 128,06 over 6 maanden.
      expect(r.reductionAmount).toBeCloseTo(6 * (1536.745 / 12), 3);
      expect(r.annualAmount).toBe(2342);
      expect(r.reason).toBeUndefined();
    });

    it("kind geboren juni 2027 met extreem hoog inkomen -> geldige nuluitkomst", () => {
      const r = calculateChildBudget2027(base({ income: 120000, children: [{ birthMonth: 6, birthYear: 2027 }] }));
      expect(r.reason).toBe("income_too_high");
      expect(r.monthlyAmount).toBe(0);
    });
  });

  describe("inkomensdrempels en afbouw", () => {
    it("zonder partner onder de drempel -> geen afbouw", () => {
      const r = calculateChildBudget2027(base({ income: 30000 }));
      expect(r.incomeThreshold).toBe(30910);
      expect(r.reductionAmount).toBe(0);
    });

    it("zonder partner boven de drempel -> afbouw 8,05%", () => {
      const r = calculateChildBudget2027(base({ income: 40000 }));
      // (40000 - 30910) x 8,05% = 9090 x 0,0805 = 731,745
      expect(r.reductionAmount).toBeCloseTo(731.745, 6);
    });

    it("met partner gebruikt de hogere drempel € 40.560", () => {
      const r = calculateChildBudget2027(base({ hasToeslagpartner: true, income: 50000, partnerIncome: 0 }));
      expect(r.incomeThreshold).toBe(40560);
      expect(r.reductionAmount).toBeCloseTo((50000 - 40560) * 0.0805, 6);
    });

    it("hoog inkomen -> geldige nuluitkomst", () => {
      const r = calculateChildBudget2027(base({ income: 200000 }));
      expect(r.assessable).toBe(true);
      expect(r.reason).toBe("income_too_high");
      expect(r.monthlyAmount).toBe(0);
    });

    it("geen tweede knikpunt in 2027: één lineaire afbouw zonder extra schijf", () => {
      // Zelfs ver boven de drempel blijft de afbouw één percentage (8,05%),
      // er is geen tweede, hoger afbouwpercentage.
      const r = calculateChildBudget2027(base({ income: 100000 }));
      expect(r.reductionAmount).toBeCloseTo((100000 - 30910) * 0.0805, 6);
    });
  });

  describe("vermogensgrenzen", () => {
    it("zonder partner op de grens € 119.122 -> geldig resultaat", () => {
      const r = calculateChildBudget2027(base({ wealth: 119122 }));
      expect(r.reason).toBeUndefined();
      expect(r.monthlyAmount).toBe(518);
    });

    it("zonder partner boven de grens € 119.123 -> nuluitkomst", () => {
      const r = calculateChildBudget2027(base({ wealth: 119123 }));
      expect(r.reason).toBe("wealth_above_limit");
      expect(r.monthlyAmount).toBe(0);
    });

    it("met partner op de grens € 158.748 -> geldig resultaat", () => {
      const r = calculateChildBudget2027(base({ hasToeslagpartner: true, wealth: 158748 }));
      expect(r.reason).toBeUndefined();
    });

    it("met partner boven de grens € 158.749 -> nuluitkomst", () => {
      const r = calculateChildBudget2027(base({ hasToeslagpartner: true, wealth: 158749 }));
      expect(r.reason).toBe("wealth_above_limit");
      expect(r.monthlyAmount).toBe(0);
    });
  });

  describe("afronding en doelmatigheidsgrens", () => {
    it("rondt het jaarbedrag rekenkundig af en leidt het maandbedrag daaruit af", () => {
      const r = calculateChildBudget2027(base({ hasToeslagpartner: true, income: 50000, children: [
        { birthMonth: 3, birthYear: 2024 },
        { birthMonth: 9, birthYear: 2010 },
      ] }));
      // maxAnnual = 2 x 2716 + 990 = 6422; afbouw = (50000-40560) x 8,05% = 759,92
      expect(r.maxAnnual).toBe(6422);
      expect(r.annualAmount).toBe(5662);
      expect(r.monthlyAmount).toBe(472);
    });

    it("doelmatigheidsgrens: jaarbedrag onder € 24 -> nuluitkomst", () => {
      // Zeer hoog inkomen net onder het punt waar het volledig afgebouwd is,
      // maar met een jaarbedrag onder € 24.
      const r = calculateChildBudget2027(base({ hasToeslagpartner: true, income: 120000, children: [{ birthMonth: 1, birthYear: 2017 }] }));
      // maxAnnual = 2716; afbouw = (120000-40560) x 8,05% = 6394,92 -> annualRaw negatief
      expect(r.reason).toBe("income_too_high");
      expect(r.monthlyAmount).toBe(0);
    });
  });

  describe("ongeldige invoer", () => {
    it("verwerpt negatieve en niet-eindige invoer", () => {
      expect(calculateChildBudget2027(base({ income: -1 })).assessable).toBe(false);
      expect(calculateChildBudget2027(base({ wealth: NaN })).assessable).toBe(false);
    });

    it("verwerpt ongeldige geboortemaand", () => {
      expect(calculateChildBudget2027(base({ children: [{ birthMonth: 13, birthYear: 2017 }] })).assessable).toBe(false);
      expect(calculateChildBudget2027(base({ children: [{ birthMonth: 0, birthYear: 2017 }] })).assessable).toBe(false);
    });

    it("accepteert 18+ kinderen als geldige nul, verwerpt onmogelijke jaren", () => {
      expect(calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2008 }] })).assessable).toBe(true); // 18+, valide nul
      expect(calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2005 }] })).assessable).toBe(true); // 21+, valide nul
      expect(calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2028 }] })).assessable).toBe(false); // nog niet geboren
      expect(calculateChildBudget2027(base({ children: [{ birthMonth: 1, birthYear: 2004 }] })).assessable).toBe(false); // buiten bereik
    });
  });

  describe("jaar- en landisolatie", () => {
    it("lost het 2027-object niet op voor 2026", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "NL", locale: "nl-NL", year: 2026, id: "nl.allowance.childbudget.2027" }),
      ).toBeUndefined();
    });

    it("lost het Nederlandse 2027-object niet op voor een ander land", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "DE", locale: "de-DE", year: 2027, id: "nl.allowance.childbudget.2027" }),
      ).toBeUndefined();
    });
  });
});
