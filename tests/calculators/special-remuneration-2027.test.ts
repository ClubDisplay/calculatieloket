import { describe, expect, it } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import {
  calculateSpecialRemuneration2027,
  type SpecialRemuneration2027Input,
} from "../../src/lib/calculators/special-remuneration";

/**
 * Onafhankelijke testfixtures voor vakantiegeld (bijzondere beloning) 2027.
 *
 * De verwachtingswaarden zijn handmatig berekend op basis van de officiële
 * witte tabel bijzondere beloningen 2027 (Nederland, Standaard), kolom
 * 'Jonger dan de AOW-leeftijd'.
 */
function base(overrides: Partial<SpecialRemuneration2027Input> = {}): SpecialRemuneration2027Input {
  return {
    grossMonthlySalary: 3000,
    accrualMonths: 12,
    vacationPayPercentage: 8,
    applyLoonheffingskorting: true,
    ...overrides,
  };
}

describe("Vakantiegeld 2027 — witte tabel bijzondere beloningen", () => {
  it("loads the 2027 parameters from the Knowledge Layer via the Rule Resolver", () => {
    const sr = resolveRule({
      type: "special_remuneration",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.payroll.special-remuneration.2027",
    });
    expect(sr).toBeDefined();
    expect(sr?.id).toBe("nl.payroll.special-remuneration.2027");
    expect(sr?.data.default_vacation_pay_percentage).toBe(8);
    expect(sr?.data.standard_rate).toHaveLength(3);
    expect(sr?.data.standard_rate[0]).toEqual({ up_to: 39338, rate: 0.3584 });
    expect(sr?.data.standard_rate[2]).toEqual({ up_to: null, rate: 0.495 });
    expect(sr?.data.standard_rate_with_lhk).toHaveLength(4);
    expect(sr?.data.standard_rate_with_lhk[0]).toEqual({ up_to: 11478, rate: 0 });
    expect(sr?.data.standard_rate_with_lhk[1]).toEqual({ up_to: 39338, rate: 0.3584 });
    expect(sr?.data.settlement_rate_loonheffingskorting).toHaveLength(8);
    expect(sr?.data.settlement_rate_loonheffingskorting[1]).toEqual({ up_to: 13434, rate: -0.0827 });
    expect(sr?.data.settlement_rate_loonheffingskorting[2]).toEqual({ up_to: 24876, rate: -0.303 });
  });

  describe("bruto opgebouwd vakantiegeld", () => {
    it("€ 3.000 per maand, 12 maanden, 8% -> € 2.880 bruto", () => {
      const r = calculateSpecialRemuneration2027(base({}));
      expect(r.assessable).toBe(true);
      expect(r.grossVacationPay).toBeCloseTo(2880, 6);
    });

    it("€ 3.000 per maand, 6 maanden, 8% -> € 1.440 bruto", () => {
      const r = calculateSpecialRemuneration2027(base({ accrualMonths: 6 }));
      expect(r.grossVacationPay).toBeCloseTo(1440, 6);
    });

    it("€ 2.000 per maand, 12 maanden, 10% -> € 2.400 bruto", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 2000, vacationPayPercentage: 10 }));
      expect(r.grossVacationPay).toBeCloseTo(2400, 6);
    });

    it("parttime salaris", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 1500 }));
      expect(r.grossVacationPay).toBeCloseTo(1440, 6); // 1500 x 12 x 8%
    });
  });

  describe("standaard tarief en verrekeningspercentage", () => {
    it("€ 3.000/maand (jaarloon € 38.880) -> standaard 35,84%, verrekening 4,47%", () => {
      const r = calculateSpecialRemuneration2027(base({}));
      expect(r.usedAnnualWage).toBeCloseTo(38880, 6);
      expect(r.annualWageEstimated).toBe(true);
      expect(r.standardRate).toBe(0.3584);
      expect(r.settlementRate).toBe(0.0447);
      expect(r.appliedRate).toBeCloseTo(0.4031, 6);
    });

    it("€ 2.000/maand (jaarloon € 25.920) -> verrekening −1,87%", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 2000 }));
      expect(r.settlementRate).toBe(-0.0187);
      expect(r.appliedRate).toBeCloseTo(0.3397, 6);
    });

    it("€ 5.000/maand (jaarloon € 64.800) -> standaard 38,02%, verrekening 12,85%", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 5000 }));
      expect(r.standardRate).toBe(0.3802);
      expect(r.settlementRate).toBe(0.1285);
      expect(r.appliedRate).toBeCloseTo(0.5087, 6);
    });

    it("€ 8.000/maand (jaarloon € 103.680) -> standaard 49,50%, verrekening 6,51%", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 8000 }));
      expect(r.standardRate).toBe(0.495);
      expect(r.settlementRate).toBe(0.0651);
      expect(r.appliedRate).toBeCloseTo(0.5601, 6);
    });

    it("expliciet jaarloon bijzondere beloningen wordt gebruikt i.p.v. schatting", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 25000 }));
      expect(r.usedAnnualWage).toBe(25000);
      expect(r.annualWageEstimated).toBe(false);
      expect(r.settlementRate).toBe(-0.0187); // 24.876 ≤ 25.000 < 30.911
    });

    it("schatting houdt rekening met het vakantiegeldpercentage (10%)", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 2000, vacationPayPercentage: 10 }));
      expect(r.usedAnnualWage).toBeCloseTo(2000 * 12 * 1.10, 6);
    });

    it("schatting houdt rekening met het vakantiegeldpercentage (8%)", () => {
      const r = calculateSpecialRemuneration2027(base({ grossMonthlySalary: 2000 }));
      expect(r.usedAnnualWage).toBeCloseTo(2000 * 12 * 1.08, 6);
    });
  });

  describe("loonheffingskorting aan/uit", () => {
    it("zonder LHK geldt uitsluitend het standaard tarief, afgerond op centen", () => {
      const r = calculateSpecialRemuneration2027(base({ applyLoonheffingskorting: false }));
      expect(r.appliedRate).toBe(0.3584);
      expect(r.estimatedLoonheffing).toBe(1032.19);
      expect(r.netVacationPay).toBe(1847.81);
    });

    it("met LHK telt het verrekeningspercentage op bij het standaard tarief, afgerond op centen", () => {
      const r = calculateSpecialRemuneration2027(base({ applyLoonheffingskorting: true }));
      expect(r.estimatedLoonheffing).toBe(1160.92);
      expect(r.netVacationPay).toBe(1719.08);
    });
  });

  describe("tabelgrenzen", () => {
    it("eerste rij (jaarloon laag, < € 11.478): met LHK 0%, zonder LHK 35,84%", () => {
      const withLhk = calculateSpecialRemuneration2027(base({ annualWage: 5000, applyLoonheffingskorting: true }));
      const withoutLhk = calculateSpecialRemuneration2027(base({ annualWage: 5000, applyLoonheffingskorting: false }));
      expect(withoutLhk.appliedRate).toBe(0.3584);
      expect(withLhk.appliedRate).toBe(0);
    });

    it("jaarloon net onder € 11.478 -> met LHK nog 0%", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 11477, applyLoonheffingskorting: true }));
      expect(r.appliedRate).toBe(0);
    });

    it("jaarloon op € 11.478 -> met LHK 27,57% (35,84% − 8,27%)", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 11478, applyLoonheffingskorting: true }));
      expect(r.appliedRate).toBeCloseTo(0.2757, 6);
    });

    it("jaarloon net onder € 39.338 -> 35,84%", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 39337 }));
      expect(r.standardRate).toBe(0.3584);
    });

    it("jaarloon op € 39.338 -> 38,02%", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 39338 }));
      expect(r.standardRate).toBe(0.3802);
    });

    it("jaarloon op € 80.820 -> 49,50%", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 80820 }));
      expect(r.standardRate).toBe(0.495);
    });

    it("jaarloon op € 147.680 -> verrekeningspercentage 0,00%", () => {
      const r = calculateSpecialRemuneration2027(base({ annualWage: 147680 }));
      expect(r.settlementRate).toBe(0);
    });
  });

  describe("rechtstreeks bruto vakantiegeld invoeren", () => {
    it("direct bruto bedrag met jaarloon -> zelfde netto als salarismethode", () => {
      const r = calculateSpecialRemuneration2027({
        directGrossAmount: 2880,
        annualWage: 38880,
        applyLoonheffingskorting: true,
      });
      expect(r.assessable).toBe(true);
      expect(r.grossVacationPay).toBe(2880);
      expect(r.appliedRate).toBeCloseTo(0.4031, 6);
      expect(r.estimatedLoonheffing).toBe(1160.92);
      expect(r.netVacationPay).toBe(1719.08);
    });

    it("direct bruto bedrag zonder jaarloon en zonder salaris -> onbeoordeelbaar", () => {
      const r = calculateSpecialRemuneration2027({
        directGrossAmount: 2880,
        applyLoonheffingskorting: true,
      });
      expect(r.assessable).toBe(false);
    });

    it("direct bruto bedrag met salaris maar zonder jaarloon -> schatting op basis van salaris", () => {
      const r = calculateSpecialRemuneration2027({
        directGrossAmount: 2880,
        grossMonthlySalary: 3000,
        applyLoonheffingskorting: true,
      });
      expect(r.assessable).toBe(true);
      expect(r.usedAnnualWage).toBeCloseTo(3000 * 12 * 1.08, 6);
      expect(r.annualWageEstimated).toBe(true);
    });
  });

  describe("ongeldige invoer", () => {
    it("verwerpt niet-eindige en niet-positieve invoer", () => {
      expect(calculateSpecialRemuneration2027(base({ grossMonthlySalary: 0 })).assessable).toBe(false);
      expect(calculateSpecialRemuneration2027(base({ grossMonthlySalary: NaN })).assessable).toBe(false);
      expect(calculateSpecialRemuneration2027(base({ accrualMonths: 13 })).assessable).toBe(false);
      expect(calculateSpecialRemuneration2027(base({ vacationPayPercentage: 101 })).assessable).toBe(false);
    });
  });

  describe("jaar- en landisolatie", () => {
    it("lost het 2027-object niet op voor 2026", () => {
      expect(
        resolveRule({ type: "special_remuneration", country: "NL", locale: "nl-NL", year: 2026, id: "nl.payroll.special-remuneration.2027" }),
      ).toBeUndefined();
    });

    it("lost het Nederlandse 2027-object niet op voor een ander land", () => {
      expect(
        resolveRule({ type: "special_remuneration", country: "DE", locale: "de-DE", year: 2027, id: "nl.payroll.special-remuneration.2027" }),
      ).toBeUndefined();
    });
  });
});
