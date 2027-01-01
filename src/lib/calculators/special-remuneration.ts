/**
 * Atlas Calculator Engine — Special remuneration (bijzondere beloningen) 2027.
 *
 * Calculates the gross vacation pay and the estimated payroll withholding
 * (loonheffing) using the official 2027 "witte tabel bijzondere beloningen"
 * loaded from the Knowledge Layer via the Rule Resolver.
 */

import { resolveRule } from "../rules/resolver";

/** A tax-rate bracket: applies to an annual wage up to `up_to` (or higher). */
interface RateBracket {
  up_to: number | null;
  rate: number;
}

/** Data shape for the 2027 special remuneration Knowledge Object. */
interface SpecialRemuneration2027Data {
  currency: string;
  period: string;
  default_vacation_pay_percentage: number;
  standard_rate: RateBracket[];
  standard_rate_with_lhk: RateBracket[];
  settlement_rate_loonheffingskorting: RateBracket[];
}

/** Input for the 2027 vacation pay (special remuneration) indication. */
export interface SpecialRemuneration2027Input {
  /** Gross monthly salary excluding vacation pay (EUR). Used when `directGrossAmount` is not set. */
  grossMonthlySalary?: number;
  /** Accrual period in months (1–12). Defaults to 12. */
  accrualMonths?: number;
  /** Vacation pay percentage (0–100). Defaults to 8. */
  vacationPayPercentage?: number;
  /** Known gross special remuneration amount (EUR). When provided, it is used directly instead of computing from salary. */
  directGrossAmount?: number;
  /** Annual wage for special remuneration (jaarloon bijzondere beloningen), from the payslip. */
  annualWage?: number;
  /** Whether to apply the loonheffingskorting. */
  applyLoonheffingskorting: boolean;
}

/** Detailed result of the 2027 vacation pay calculation. */
export interface SpecialRemuneration2027Result {
  assessable: boolean;
  status: "ok" | "invalid_input";
  error?: string;
  year: number;
  grossVacationPay: number;
  standardRate: number;
  settlementRate: number;
  appliedRate: number;
  estimatedLoonheffing: number;
  netVacationPay: number;
  usedAnnualWage: number;
  annualWageEstimated: boolean;
}

const DEFAULT_PERCENTAGE = 8;
const DEFAULT_ACCRUAL_MONTHS = 12;

function loadSpecialRemuneration2027(): SpecialRemuneration2027Data | undefined {
  const obj = resolveRule({
    type: "special_remuneration",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.payroll.special-remuneration.2027",
  });

  if (!obj?.data) return undefined;
  const data = obj.data as SpecialRemuneration2027Data;

  if (!Array.isArray(data.standard_rate) || !Array.isArray(data.standard_rate_with_lhk) || !Array.isArray(data.settlement_rate_loonheffingskorting)) {
    return undefined;
  }
  if (!Number.isFinite(data.default_vacation_pay_percentage)) return undefined;

  return data;
}

function lookupRate(brackets: RateBracket[], annualWage: number): number {
  // `up_to` is the exclusive upper bound of the bracket (the threshold where the
  // next bracket starts), matching the witte tabel convention.
  for (const bracket of brackets) {
    if (bracket.up_to === null || annualWage < bracket.up_to) {
      return bracket.rate;
    }
  }
  // Fallback: the last bracket.
  return brackets[brackets.length - 1]?.rate ?? 0;
}

function emptyResult(error: string, input: SpecialRemuneration2027Input): SpecialRemuneration2027Result {
  return {
    assessable: false,
    status: "invalid_input",
    error,
    year: 2027,
    grossVacationPay: 0,
    standardRate: 0,
    settlementRate: 0,
    appliedRate: 0,
    estimatedLoonheffing: 0,
    netVacationPay: 0,
    usedAnnualWage: 0,
    annualWageEstimated: false,
  };
}

/**
 * Calculate the 2027 gross vacation pay and estimated loonheffing using the
 * official witte tabel bijzondere beloningen.
 *
 * The annual wage for special remuneration (jaarloon bijzondere beloningen)
 * determines the applicable rate. If not provided, it is estimated as
 * gross monthly salary x 12 x (1 + percentage/100), which is reported as an
 * assumption. The loonheffing is rounded down to cents in favour of the
 * employee, as the official table prescribes.
 */
export function calculateSpecialRemuneration2027(
  input: SpecialRemuneration2027Input,
): SpecialRemuneration2027Result {
  const params = loadSpecialRemuneration2027();
  if (!params) {
    return emptyResult("De witte tabel voor 2027 is niet beschikbaar.", input);
  }

  const accrualMonths = input.accrualMonths ?? DEFAULT_ACCRUAL_MONTHS;
  const percentage = input.vacationPayPercentage ?? DEFAULT_PERCENTAGE;
  const directGrossAmount = input.directGrossAmount;
  const hasDirectGross = directGrossAmount !== undefined && Number.isFinite(directGrossAmount);

  if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
    return emptyResult("Het vakantiegeldpercentage moet tussen 0 en 100 liggen.", input);
  }

  let grossVacationPay: number;
  const grossMonthlySalary = input.grossMonthlySalary;

  if (hasDirectGross) {
    if (directGrossAmount <= 0) {
      return emptyResult("Vul een geldig bruto vakantiegeldbedrag in (hoger dan 0).", input);
    }
    grossVacationPay = directGrossAmount;
  } else {
    if (!Number.isFinite(grossMonthlySalary) || grossMonthlySalary <= 0) {
      return emptyResult("Vul een geldig bruto maandsalaris in (hoger dan 0).", input);
    }
    if (!Number.isFinite(accrualMonths) || accrualMonths < 1 || accrualMonths > 12) {
      return emptyResult("De opbouwperiode moet tussen 1 en 12 maanden liggen.", input);
    }
    grossVacationPay = grossMonthlySalary * accrualMonths * (percentage / 100);
  }

  let usedAnnualWage: number;
  let annualWageEstimated = false;

  if (input.annualWage !== undefined && Number.isFinite(input.annualWage) && input.annualWage > 0) {
    usedAnnualWage = input.annualWage;
  } else if (Number.isFinite(grossMonthlySalary) && grossMonthlySalary > 0) {
    // Estimated annual wage: 12 months plus the chosen vacation pay percentage.
    // This is an assumption, not the definitive jaarloon bijzondere beloningen.
    usedAnnualWage = grossMonthlySalary * 12 * (1 + percentage / 100);
    annualWageEstimated = true;
  } else {
    // Direct gross amount without an annual wage and without a salary cannot
    // determine the applicable rate.
    return emptyResult("Vul het jaarloon bijzondere beloningen in (of gebruik de salarismethode).", input);
  }

  const standardRate = lookupRate(params.standard_rate, usedAnnualWage);
  const standardRateWithLhk = lookupRate(params.standard_rate_with_lhk, usedAnnualWage);
  const settlementRate = lookupRate(params.settlement_rate_loonheffingskorting, usedAnnualWage);
  // Met loonheffingskorting geldt het afzonderlijke standaardtarief met LHK
  // (0% bij de laagste jaarlonen), plus het verrekeningspercentage.
  const appliedRate = input.applyLoonheffingskorting ? standardRateWithLhk + settlementRate : standardRate;

  // Rond de inhouding af op centen in het voordeel van de werknemer (naar beneden).
  const rawLoonheffing = grossVacationPay * appliedRate;
  const estimatedLoonheffing = Math.floor(rawLoonheffing * 100 + 1e-6) / 100;
  const netVacationPay = grossVacationPay - estimatedLoonheffing;

  return {
    assessable: true,
    status: "ok",
    year: 2027,
    grossVacationPay,
    standardRate,
    settlementRate,
    appliedRate,
    estimatedLoonheffing,
    netVacationPay,
    usedAnnualWage,
    annualWageEstimated,
  };
}
