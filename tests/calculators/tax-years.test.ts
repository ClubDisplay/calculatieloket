import { describe, expect, it } from "vitest";
import { calculateBox1Tax, calculateGeneralTaxCredit, calculateLabourTaxCredit, calculateNetIncomeEstimate, getIncomeTaxRules, type TaxYear } from "../../src/lib/calculators/tax";
import { taxBracketDisplay } from "../../src/lib/calculators/tax-display";

const bands = [[2026, 38883, 78426, .3575, .3756], [2027, 39337, 80819, .3584, .3802]] as const;

describe("year specific salary estimates", () => {
  it.each(bands)("%i: applies the official rates on both sides of each boundary", (year, first, second, rate1, rate2) => {
    const firstTax = first * rate1;
    const secondTax = firstTax + (second - first) * rate2;
    expect(calculateBox1Tax(first - 1, year)).toBeCloseTo(firstTax - rate1, 8);
    expect(calculateBox1Tax(first, year)).toBeCloseTo(firstTax, 8);
    expect(calculateBox1Tax(first + 1, year)).toBeCloseTo(firstTax + rate2, 8);
    expect(calculateBox1Tax(second - 1, year)).toBeCloseTo(secondTax - rate2, 8);
    expect(calculateBox1Tax(second, year)).toBeCloseTo(secondTax, 8);
    expect(calculateBox1Tax(second + 1, year)).toBeCloseTo(secondTax + .495, 8);
  });
  it("generates 2026 and 2027 rate displays from their respective rules", () => {
    expect(taxBracketDisplay(2026)).toEqual([
      {label:"Tot € 38.883", rate:"35,75%"},
      {label:"Meer dan € 38.883 t/m € 78.426", rate:"37,56%"},
      {label:"Boven € 78.426", rate:"49,50%"},
    ]);
    expect(taxBracketDisplay(2027)).toEqual([
      {label:"Tot € 39.337", rate:"35,84%"},
      {label:"Meer dan € 39.337 t/m € 80.819", rate:"38,02%"},
      {label:"Boven € 80.819", rate:"49,50%"},
    ]);
  });
  it("uses the official 2027 credit schedule", () => {
    expect(calculateGeneralTaxCredit(30910, 2027)).toBe(3164);
    expect(calculateGeneralTaxCredit(30911, 2027)).toBeCloseTo(3164 - .0634, 8);
    expect(calculateGeneralTaxCredit(80820, 2027)).toBe(0);
    expect(calculateLabourTaxCredit(10000, 2027)).toBeCloseTo(827.30, 8);
    expect(calculateLabourTaxCredit(12439, 2027)).toBeCloseTo(1029 + .30297, 8);
    expect(calculateLabourTaxCredit(26866, 2027)).toBeCloseTo(5400 + .01869, 8);
    expect(calculateLabourTaxCredit(47785, 2027)).toBeCloseTo(5791 - .0651, 8);
    expect(calculateLabourTaxCredit(136741, 2027)).toBe(0);
  });
  it.each([[2026, 16333.4337, 7795.91898, 3068.54044], [2027, 16388.3254, 7993.54155, 3080.4346791666667], [2026, 34838.5533, 2747.1672, 4885.717825], [2027, 34770.8322, 2995.8664, 4912.086183333334]])("%i: independently calculated salary fixture", (year, tax, credits, net) => {
    const gross = net < 4000 ? 3500 : 7000;
    const result = calculateNetIncomeEstimate({grossMonthlySalary:gross,pensionAmount:0,applyLoonheffingskorting:true}, year as TaxYear);
    expect(result.incomeTax).toBeCloseTo(tax, 6);
    expect(result.totalCredits).toBeCloseTo(credits, 6);
    expect(result.netMonthly).toBeCloseTo(net, 6);
  });
  it("2027 payroll estimate cannot exceed gross less pension from unused credits", () => {
    const result = calculateNetIncomeEstimate({grossMonthlySalary:500,pensionAmount:0,applyLoonheffingskorting:true}, 2027);
    expect(result.netYearly).toBeLessThanOrEqual(result.taxableIncome);
  });
  it("keeps years independent and uses no credit when disabled", () => {
    expect(getIncomeTaxRules(2026).generalCredit.max).toBe(3115);
    expect(getIncomeTaxRules(2027).generalCredit.max).toBe(3164);
    const result = calculateNetIncomeEstimate({grossMonthlySalary:7000,pensionAmount:150,applyLoonheffingskorting:false}, 2027);
    expect(result.taxableIncome).toBe(88920);
    expect(result.totalCredits).toBe(0);
  });
});
