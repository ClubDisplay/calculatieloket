import { describe, expect, it } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import {
  calculateHealthcareAllowance2027,
  type HealthcareAllowance2027Input,
} from "../../src/lib/calculators/allowances";

/**
 * Official 2027 monthly tables from Dienst Toeslagen (Belastingdienst):
 * https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/hoeveel-zorgtoeslag
 *
 * These tables are the independent test oracle. The engine must reproduce them
 * exactly through the formula, without a hardcoded 2027 table.
 */
const SINGLE_TABLE_2027: Array<[number, number]> = [
  [30500, 140],
  [31000, 139],
  [31500, 134],
  [32000, 128],
  [32500, 122],
  [33000, 116],
  [33500, 111],
  [34000, 105],
  [34500, 99],
  [35000, 93],
  [35500, 88],
  [36000, 82],
  [36500, 76],
  [37000, 70],
  [37500, 65],
  [38000, 59],
  [38500, 53],
  [39000, 48],
  [39500, 42],
  [40000, 36],
  [40500, 30],
  [41000, 25],
  [41500, 19],
  [42000, 13],
  [42500, 7],
  [43000, 2],
];

const COUPLE_TABLE_2027: Array<[number, number]> = [
  [30500, 270],
  [31000, 269],
  [31500, 263],
  [32000, 257],
  [32500, 251],
  [33000, 246],
  [33500, 240],
  [34000, 234],
  [34500, 228],
  [35000, 223],
  [35500, 217],
  [36000, 211],
  [36500, 206],
  [37000, 200],
  [37500, 194],
  [38000, 188],
  [38500, 183],
  [39000, 177],
  [39500, 171],
  [40000, 165],
  [40500, 160],
  [41000, 154],
  [41500, 148],
  [42000, 142],
  [42500, 137],
  [43000, 131],
  [43500, 125],
  [44000, 120],
  [44500, 114],
  [45000, 108],
  [45500, 102],
  [46000, 97],
  [46500, 91],
  [47000, 85],
  [47500, 79],
  [48000, 74],
  [48500, 68],
  [49000, 62],
  [49500, 56],
  [50000, 51],
  [50500, 45],
  [51000, 39],
  [51500, 34],
  [52000, 28],
  [52500, 22],
  [53000, 16],
  [53500, 11],
  [54000, 5],
];

function single(overrides: Partial<HealthcareAllowance2027Input> = {}): HealthcareAllowance2027Input {
  return { income: 28000, hasPartner: false, age: 35, wealth: 0, ...overrides };
}

describe("Zorgtoeslag 2027 — formula-based Atlas engine", () => {
  it("loads the 2027 parameters from the Knowledge Layer via the Rule Resolver", () => {
    const health = resolveRule({
      type: "allowance_threshold",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.allowance.health.2027",
    });
    expect(health).toBeDefined();
    expect(health?.id).toBe("nl.allowance.health.2027");
    expect(health?.data.standard_premium).toBe(2286);
    expect(health?.data.threshold_income).toBe(30910);
    expect(health?.data.norm_percentage_single).toBe(0.0193);
    expect(health?.data.norm_percentage_couple).toBe(0.04307);
    expect(health?.data.reduction_rate).toBe(0.1376);
    expect(health?.data.income_limit_single).toBe(43017);
    expect(health?.data.income_limit_couple).toBe(54290);
    expect(health?.data.wealth_limit_single).toBe(119122);
    expect(health?.data.wealth_limit_couple).toBe(158748);
  });

  describe("single person (no toeslagpartner)", () => {
    it.each(SINGLE_TABLE_2027)("income %i -> monthly zorgtoeslag %i", (income, expected) => {
      const result = calculateHealthcareAllowance2027(single({ income }));
      expect(result.assessable).toBe(true);
      expect(result.monthlyAmount).toBe(expected);
    });

    it("pays the maximum at or below the threshold income", () => {
      expect(calculateHealthcareAllowance2027(single({ income: 15000 })).monthlyAmount).toBe(140);
      expect(calculateHealthcareAllowance2027(single({ income: 30909 })).monthlyAmount).toBe(140);
    });

    it("returns a valid result at the official income limit and zero above it", () => {
      expect(calculateHealthcareAllowance2027(single({ income: 43017 })).monthlyAmount).toBe(2);
      const above = calculateHealthcareAllowance2027(single({ income: 43018 }));
      expect(above.assessable).toBe(true);
      expect(above.status).toBe("ok");
      expect(above.reason).toBe("income_above_limit");
      expect(above.monthlyAmount).toBe(0);
    });

    it("reports a valid zero for wealth above the limit", () => {
      const result = calculateHealthcareAllowance2027(single({ income: 25000, wealth: 119123 }));
      expect(result.assessable).toBe(true);
      expect(result.status).toBe("ok");
      expect(result.reason).toBe("wealth_above_limit");
      expect(result.monthlyAmount).toBe(0);
    });

    it("allows wealth exactly at the limit", () => {
      const result = calculateHealthcareAllowance2027(single({ income: 25000, wealth: 119122 }));
      expect(result.reason).toBeUndefined();
      expect(result.monthlyAmount).toBe(140);
    });
  });

  describe("couple (with toeslagpartner)", () => {
    it.each(COUPLE_TABLE_2027)("joint income %i -> monthly zorgtoeslag %i", (income, expected) => {
      const result = calculateHealthcareAllowance2027({ income, hasPartner: true, age: 35, wealth: 0 });
      expect(result.assessable).toBe(true);
      expect(result.monthlyAmount).toBe(expected);
    });

    it("returns a valid zero above the couple income limit", () => {
      const result = calculateHealthcareAllowance2027({ income: 54291, hasPartner: true, age: 35, wealth: 0 });
      expect(result.assessable).toBe(true);
      expect(result.reason).toBe("income_above_limit");
      expect(result.monthlyAmount).toBe(0);
    });

    it("applies the couple wealth limit", () => {
      const result = calculateHealthcareAllowance2027({ income: 25000, hasPartner: true, age: 35, wealth: 158749 });
      expect(result.reason).toBe("wealth_above_limit");
      expect(result.monthlyAmount).toBe(0);
    });

    it("halves the amount when the partner is not insured under the Zvw", () => {
      const bothInsured = calculateHealthcareAllowance2027({ income: 35000, hasPartner: true, age: 35, wealth: 0 });
      const partnerNotInsured = calculateHealthcareAllowance2027({
        income: 35000,
        hasPartner: true,
        age: 35,
        wealth: 0,
        partnerInsured: false,
      });
      expect(bothInsured.monthlyAmount).toBe(223);
      expect(partnerNotInsured.monthlyAmount).toBe(111);
    });
  });

  describe("non-assessable situations", () => {
    it("rejects applicants younger than 18", () => {
      const result = calculateHealthcareAllowance2027(single({ age: 17 }));
      expect(result.assessable).toBe(false);
      expect(result.status).toBe("under_18");
      expect(result.error).toBeTruthy();
    });

    it("accepts applicants aged 18 and older", () => {
      expect(calculateHealthcareAllowance2027(single({ age: 18 })).assessable).toBe(true);
    });

    it("rejects non-finite or negative inputs", () => {
      expect(calculateHealthcareAllowance2027(single({ income: NaN })).assessable).toBe(false);
      expect(calculateHealthcareAllowance2027(single({ income: -100 })).assessable).toBe(false);
      expect(calculateHealthcareAllowance2027(single({ wealth: -1 })).assessable).toBe(false);
    });

    it("ignores partner income when single", () => {
      const result = calculateHealthcareAllowance2027(single({ income: 25000, partnerIncome: 50000 }));
      expect(result.totalIncome).toBe(25000);
      expect(result.monthlyAmount).toBe(140);
    });
  });

  describe("year and country isolation", () => {
    it("does not resolve the 2027 object for year 2026", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "NL", locale: "nl-NL", year: 2026, id: "nl.allowance.health.2027" }),
      ).toBeUndefined();
    });

    it("does not resolve the 2026 object for year 2027", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "NL", locale: "nl-NL", year: 2027, id: "nl.allowance.health.2026" }),
      ).toBeUndefined();
    });

    it("does not resolve the Dutch 2027 object for another country", () => {
      expect(
        resolveRule({ type: "allowance_threshold", country: "DE", locale: "de-DE", year: 2027, id: "nl.allowance.health.2027" }),
      ).toBeUndefined();
    });
  });
});
