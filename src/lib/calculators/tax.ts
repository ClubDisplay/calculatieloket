/**
 * Atlas Calculator Engine — Tax module v0.1
 *
 * Pure functions for Dutch 2026 and 2027 Box 1 income tax and tax credits.
 * Year-specific values are resolved from official-source Knowledge Objects.
 * No DOM, no HTML, no formatting, no storage.
 *
 * The 2026 entry points are preserved for archived calculators.
 */

import { resolveRule } from "../rules/resolver";
import { AHK_2026, AK_2026, TAX_2026 } from "../utils/constants";

/** Data shape for a tax_bracket Knowledge Object (e.g. nl.tax.box1.2026). */
interface TaxBracketData {
  brackets: Array<{ up_to: number | null; rate: number }>;
}

/** Data shape for the nl.tax.ahk.2026 tax_credit Knowledge Object. */
interface GeneralTaxCreditData {
  max: number;
  phase_out: { threshold: number; rate: number };
  cut_off: number;
}

/** Data shape for the nl.tax.ak.2026 tax_credit Knowledge Object. */
interface LabourTaxCreditData {
  brackets: Array<{ up_to: number | null; base?: number; rate: number }>;
}

/** Input for the Dutch 2026 net income estimate. */
export interface TaxIncomeInput {
  /** Gross monthly salary in EUR. */
  grossMonthlySalary: number;
  /** Employee pension contribution as a percentage of gross salary (0–100). */
  pensionRate?: number;
  /** Employee pension contribution as a fixed monthly amount in EUR. Takes priority over `pensionRate`. */
  pensionAmount?: number;
  /** Whether to apply loonheffingskorting (general + labour tax credits). */
  applyLoonheffingskorting: boolean;
}

/** Detailed breakdown of the 2026 net income estimate. */
export interface TaxBreakdown {
  grossYearly: number;
  holidayPay: number;
  pensionAmount: number;
  taxableIncome: number;
  incomeTax: number;
  generalTaxCredit: number;
  labourTaxCredit: number;
  totalCredits: number;
  netYearly: number;
  netMonthly: number;
}

/** Result of the 2026 net income estimate. */
export interface TaxIncomeResult {
  valid: boolean;
  grossYearly: number;
  taxableIncome: number;
  incomeTax: number;
  totalCredits: number;
  netYearly: number;
  netMonthly: number;
  breakdown: TaxBreakdown;
  error?: string;
}

/**
 * Load the requested year’s Box 1 tax brackets via the Rule Resolver.
 * Only the original 2026 year has a legacy fallback.
 */
function loadTaxBrackets(year: TaxYear): Array<{ upTo: number; rate: number }> {
  const obj = resolveRule({
    type: "tax_bracket",
    id: `nl.tax.box1.${year}`,
    country: "NL",
    locale: "nl-NL",
    year,
  });

  if (obj?.data) {
    const data = obj.data as TaxBracketData;
    if (
      Array.isArray(data.brackets) &&
      data.brackets.length > 0 &&
      data.brackets.every(
        (b) => typeof b.rate === "number" && (typeof b.up_to === "number" || b.up_to === null),
      )
    ) {
      return data.brackets.map((b) => ({ upTo: b.up_to ?? Infinity, rate: b.rate }));
    }
  }

  if (year !== 2026) throw new Error(`Missing Box 1 rules for ${year}`);
  return TAX_2026.brackets.map((b) => ({ upTo: b.upTo, rate: b.rate }));
}

/**
 * Load the requested year’s general tax credit (AHK) via the Rule Resolver.
 * Only the original 2026 year has a legacy fallback.
 */
function loadGeneralTaxCredit(year: TaxYear): {
  max: number;
  phaseOutThreshold: number;
  phaseOutRate: number;
  cutOff: number;
} {
  const obj = resolveRule({
    type: "tax_credit",
    country: "NL",
    locale: "nl-NL",
    year,
    id: `nl.tax.ahk.${year}`,
  });

  if (obj?.data) {
    const data = obj.data as GeneralTaxCreditData;
    if (
      typeof data.max === "number" &&
      data.phase_out &&
      typeof data.phase_out.threshold === "number" &&
      typeof data.phase_out.rate === "number" &&
      typeof data.cut_off === "number"
    ) {
      return {
        max: data.max,
        phaseOutThreshold: data.phase_out.threshold,
        phaseOutRate: data.phase_out.rate,
        cutOff: data.cut_off,
      };
    }
  }

  if (year !== 2026) throw new Error(`Missing AHK rules for ${year}`);
  return {
    max: AHK_2026.max,
    phaseOutThreshold: AHK_2026.phaseOutThreshold,
    phaseOutRate: AHK_2026.phaseOutRate,
    cutOff: AHK_2026.cutOff,
  };
}

/**
 * Load the requested year’s labour tax credit (AK) brackets via the Rule Resolver.
 * Only the original 2026 year has a legacy fallback.
 */
function loadLabourTaxCreditBrackets(year: TaxYear): Array<{ upTo: number; base?: number; rate: number }> {
  const obj = resolveRule({
    type: "tax_credit",
    country: "NL",
    locale: "nl-NL",
    year,
    id: `nl.tax.ak.${year}`,
  });

  if (obj?.data) {
    const data = obj.data as LabourTaxCreditData;
    if (
      Array.isArray(data.brackets) &&
      data.brackets.length > 0 &&
      data.brackets.every(
        (b) => typeof b.rate === "number" && (typeof b.up_to === "number" || b.up_to === null),
      )
    ) {
      return data.brackets.map((b) => ({ upTo: b.up_to ?? Infinity, base: b.base, rate: b.rate }));
    }
  }

  if (year !== 2026) throw new Error(`Missing AK rules for ${year}`);
  return AK_2026.brackets.map((b) => ({ upTo: b.upTo, base: b.base, rate: b.rate }));
}

export type TaxYear = 2026 | 2027;

/** Resolve one year's rules; no silent fallback to another year. */
export function getIncomeTaxRules(year: TaxYear) {
  return {
    brackets: loadTaxBrackets(year),
    generalCredit: loadGeneralTaxCredit(year),
    labourCreditBrackets: loadLabourTaxCreditBrackets(year),
  };
}

/**
 * Calculate Box 1 income tax for the selected year (under AOW age).
 *
 * @param taxableIncome Yearly taxable income in EUR.
 * @returns The income tax amount, never negative.
 */
export function calculateBox1Tax(taxableIncome: number, year: TaxYear): number {
  if (!Number.isFinite(taxableIncome) || taxableIncome <= 0) {
    return 0;
  }

  let tax = 0;
  let remaining = taxableIncome;
  let previousLimit = 0;

  for (const bracket of loadTaxBrackets(year)) {
    const limit = bracket.upTo === Infinity ? Infinity : bracket.upTo;
    const band = limit === Infinity ? remaining : Math.min(remaining, limit - previousLimit);

    if (band <= 0) {
      break;
    }

    tax += band * bracket.rate;
    remaining -= band;
    previousLimit = limit;

    if (remaining <= 0) {
      break;
    }
  }

  return tax;
}

/**
 * Calculate the selected year’s general tax credit (Algemene heffingskorting).
 *
 * @param taxableIncome Yearly taxable income in EUR.
 * @returns The credit amount, never negative.
 */
export function calculateGeneralTaxCredit(taxableIncome: number, year: TaxYear): number {
  const values = loadGeneralTaxCredit(year);
  if (!Number.isFinite(taxableIncome) || taxableIncome <= 0) {
    return 0;
  }

  if (taxableIncome <= values.phaseOutThreshold) {
    return values.max;
  }

  if (taxableIncome >= values.cutOff) {
    return 0;
  }

  return Math.max(0, values.max - values.phaseOutRate * (taxableIncome - values.phaseOutThreshold));
}

/**
 * Calculate the selected year’s labour tax credit (Arbeidskorting).
 *
 * @param labourIncome Yearly labour income in EUR.
 * @returns The credit amount, never negative.
 */
export function calculateLabourTaxCredit(labourIncome: number, year: TaxYear): number {
  if (!Number.isFinite(labourIncome) || labourIncome <= 0) {
    return 0;
  }

  let previousUpTo = 0;

  for (const bracket of loadLabourTaxCreditBrackets(year)) {
    if (labourIncome <= bracket.upTo || bracket.upTo === Infinity) {
      const base = bracket.base ?? 0;
      return Math.max(0, base + bracket.rate * (labourIncome - previousUpTo));
    }

    previousUpTo = bracket.upTo;
  }

  return 0;
}

/**
 * Estimate the selected year’s net yearly and monthly income.
 *
 * Supported situations: people below the AOW age, resident in the Netherlands
 * for the full year, with one employment income, 8% holiday pay, an optional
 * employee pension contribution and a choice whether to apply AHK and AK.
 * AOW-age transitions, multiple employers, other income or deductions,
 * international situations, special-payroll rules and other tax credits are
 * outside this simplified estimate.
 *
 * Gross yearly income includes 8% holiday pay. Taxable income is gross yearly
 * income minus the employee pension contribution. Net income is taxable income
 * minus income tax plus applicable credits. AHK and AK reduce the calculated
 * tax to at most zero in this model; they are not added as a separate payment.
 *
 * @param input The gross salary, pension rate and loonheffingskorting flag.
 * @returns A detailed TaxIncomeResult.
 */
export function calculateNetIncomeEstimate(input: TaxIncomeInput, year: TaxYear): TaxIncomeResult {
  if (!Number.isFinite(input.grossMonthlySalary) || input.grossMonthlySalary < 0) {
    return {
      valid: false,
      grossYearly: 0,
      taxableIncome: 0,
      incomeTax: 0,
      totalCredits: 0,
      netYearly: 0,
      netMonthly: 0,
      breakdown: {
        grossYearly: 0,
        holidayPay: 0,
        pensionAmount: 0,
        taxableIncome: 0,
        incomeTax: 0,
        generalTaxCredit: 0,
        labourTaxCredit: 0,
        totalCredits: 0,
        netYearly: 0,
        netMonthly: 0,
      },
      error: "Vul een geldig bruto maandsalaris in (hoger dan of gelijk aan 0).",
    };
  }

  const grossYearly = input.grossMonthlySalary * 12.96;
  const holidayPay = input.grossMonthlySalary * 12 * 0.08;

  // Prefer a fixed monthly pension amount over a percentage. Negative amounts are treated as 0.
  const monthlyPension =
    input.pensionAmount !== undefined && Number.isFinite(input.pensionAmount)
      ? Math.max(0, input.pensionAmount)
      : input.grossMonthlySalary * ((input.pensionRate ?? 0) / 100);
  const pensionAmount = monthlyPension * 12;

  const taxableIncome = grossYearly - pensionAmount;

  const incomeTax = calculateBox1Tax(taxableIncome, year);
  const generalTaxCredit = input.applyLoonheffingskorting ? calculateGeneralTaxCredit(taxableIncome, year) : 0;
  const labourTaxCredit = input.applyLoonheffingskorting ? calculateLabourTaxCredit(taxableIncome, year) : 0;
  // AHK and AK reduce the calculated tax to at most zero; they are not a payment.
  // Apply the same treatment to the preserved 2026 and current 2027 estimates.
  const totalCredits = Math.min(incomeTax, generalTaxCredit + labourTaxCredit);
  const netYearly = taxableIncome - incomeTax + totalCredits;
  const netMonthly = netYearly / 12;

  const breakdown: TaxBreakdown = {
    grossYearly,
    holidayPay,
    pensionAmount,
    taxableIncome,
    incomeTax,
    generalTaxCredit,
    labourTaxCredit,
    totalCredits,
    netYearly,
    netMonthly,
  };

  return {
    valid: true,
    grossYearly,
    taxableIncome,
    incomeTax,
    totalCredits,
    netYearly,
    netMonthly,
    breakdown,
  };
}

// Backward-compatible 2026 entry points for the existing calculators.
export const calculateBox1Tax2026 = (income: number) => calculateBox1Tax(income, 2026);
export const calculateGeneralTaxCredit2026 = (income: number) => calculateGeneralTaxCredit(income, 2026);
export const calculateLabourTaxCredit2026 = (income: number) => calculateLabourTaxCredit(income, 2026);
export const calculateNetIncomeEstimate2026 = (input: TaxIncomeInput) => calculateNetIncomeEstimate(input, 2026);
