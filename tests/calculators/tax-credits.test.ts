import { describe, expect, it } from "vitest";
import {
  calculateNetIncomeEstimate,
  calculateNetIncomeEstimate2026,
  type TaxYear,
} from "../../src/lib/calculators/tax";
import { calculateVacationPay } from "../../src/lib/calculators/vacation-pay";

const estimate = (grossMonthlySalary: number, year: TaxYear, applyLoonheffingskorting = true, pensionAmount = 0) =>
  calculateNetIncomeEstimate({ grossMonthlySalary, pensionAmount, applyLoonheffingskorting }, year);

describe("income tax credits: zero and low incomes", () => {
  it.each([2026, 2027] as const)("%i: zero income has no tax, credits or net income", (year) => {
    const result = estimate(0, year);
    expect(result.valid).toBe(true);
    expect(result.grossYearly).toBe(0);
    expect(result.taxableIncome).toBe(0);
    expect(result.incomeTax).toBe(0);
    expect(result.totalCredits).toBe(0);
    expect(result.netYearly).toBe(0);
    expect(result.netMonthly).toBe(0);
  });

  it("2026: €500 gross per month caps AHK + AK at the calculated tax", () => {
    const result = estimate(500, 2026);
    // Independent fixtures from the official 2026 tables:
    // gross = €500 × 12,96 = €6.480; tax = €6.480 × 35,75% = €2.316,60.
    // Raw AHK + AK = €3.115 + €539,3952 = €3.654,3952.
    expect(result.grossYearly).toBe(6480);
    expect(result.taxableIncome).toBe(6480);
    expect(result.incomeTax).toBeCloseTo(2316.6, 8);
    expect(result.totalCredits).toBeCloseTo(2316.6, 8);
    expect(result.netYearly).toBeCloseTo(6480, 8);
    expect(result.netMonthly).toBeCloseTo(540, 8);
  });

  it("2027: the same low-income case keeps its existing correct result", () => {
    const result = estimate(500, 2027);
    // Official 2027 table: tax = €6.480 × 35,84% = €2.322,432.
    // Raw AHK + AK = €3.164 + €536,0904 = €3.700,0904.
    expect(result.incomeTax).toBeCloseTo(2322.432, 8);
    expect(result.totalCredits).toBeCloseTo(2322.432, 8);
    expect(result.netYearly).toBeCloseTo(6480, 8);
    expect(result.netMonthly).toBeCloseTo(540, 8);
  });

  it("2026: €750 is still capped, while €1.000 is above the credit transition", () => {
    const capped = estimate(750, 2026);
    expect(capped.incomeTax).toBeCloseTo(3474.9, 8);
    expect(capped.totalCredits).toBeCloseTo(3474.9, 8);
    expect(capped.netYearly).toBeCloseTo(9720, 8);

    const aboveTransition = estimate(1000, 2026);
    // Raw AHK + AK = €4.419,53955 and remains below the tax of €4.633,20.
    expect(aboveTransition.incomeTax).toBeCloseTo(4633.2, 8);
    expect(aboveTransition.totalCredits).toBeCloseTo(4419.53955, 8);
    expect(aboveTransition.netYearly).toBeCloseTo(12746.33955, 8);
  });

  it("2026: disabling loonheffingskorting leaves tax unchanged and gives no credits", () => {
    const result = estimate(500, 2026, false);
    expect(result.incomeTax).toBeCloseTo(2316.6, 8);
    expect(result.totalCredits).toBe(0);
    expect(result.netYearly).toBeCloseTo(4163.4, 8);
  });

  it("2026: pension reduces taxable income before tax and credits are calculated", () => {
    const withLhk = estimate(500, 2026, true, 150);
    expect(withLhk.grossYearly).toBe(6480);
    expect(withLhk.breakdown.pensionAmount).toBe(1800);
    expect(withLhk.taxableIncome).toBe(4680);
    expect(withLhk.incomeTax).toBeCloseTo(1673.1, 8);
    expect(withLhk.totalCredits).toBeCloseTo(1673.1, 8);
    expect(withLhk.netYearly).toBeCloseTo(4680, 8);

    const withoutLhk = estimate(500, 2026, false, 150);
    expect(withoutLhk.taxableIncome).toBe(4680);
    expect(withoutLhk.totalCredits).toBe(0);
    expect(withoutLhk.netYearly).toBeCloseTo(3006.9, 8);
  });

  it("2026: low-income vacation pay uses the same capped tax treatment", () => {
    const result = calculateVacationPay({
      grossMonthlySalary: 500,
      vacationPayPercentage: 8,
      pensionAmount: 0,
      applyLoonheffingskorting: true,
    });
    expect(result.grossVacationPay).toBe(480);
    expect(result.breakdown.totalNetYearly).toBeCloseTo(6480, 8);
    expect(result.breakdown.noVacationNetYearly).toBeCloseTo(6000, 8);
    expect(result.netVacationPay).toBeCloseTo(480, 8);
    expect(result.estimatedTax).toBeCloseTo(0, 8);
  });
});

describe("income tax credits: definitions and year isolation", () => {
  it("uses gross including holiday pay, taxable income after pension and net after capped credits", () => {
    const result = calculateNetIncomeEstimate2026({
      grossMonthlySalary: 500,
      pensionAmount: 150,
      applyLoonheffingskorting: true,
    });
    expect(result.grossYearly).toBe(500 * 12.96);
    expect(result.breakdown.holidayPay).toBe(500 * 12 * 0.08);
    expect(result.taxableIncome).toBe(result.grossYearly - 1800);
    expect(result.netYearly).toBeCloseTo(
      result.taxableIncome - result.incomeTax + result.totalCredits,
      8,
    );
  });

  it.each([
    [2026, 3500, 16333.4337, 7795.91898, 3068.54044],
    [2026, 7000, 34838.5533, 2747.1672, 4885.717825],
    [2027, 3500, 16388.3254, 7993.54155, 3080.4346791666667],
    [2027, 7000, 34770.8322, 2995.8664, 4912.086183333334],
  ] as const)("%i: average and higher incomes keep their independent fixture", (year, gross, tax, credits, net) => {
    const result = estimate(gross, year);
    expect(result.incomeTax).toBeCloseTo(tax, 6);
    expect(result.totalCredits).toBeCloseTo(credits, 6);
    expect(result.netMonthly).toBeCloseTo(net, 6);
  });

  it("2026 and 2027 use their own official low-income parameters", () => {
    const result2026 = estimate(500, 2026);
    const result2027 = estimate(500, 2027);
    expect(result2026.incomeTax).toBeCloseTo(2316.6, 8);
    expect(result2027.incomeTax).toBeCloseTo(2322.432, 8);
    expect(result2026.totalCredits).not.toBe(result2027.totalCredits);
    expect(result2026.netYearly).toBe(result2027.netYearly);
  });
});
