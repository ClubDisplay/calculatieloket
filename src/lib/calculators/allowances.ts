/**
 * Atlas Calculator Engine — Allowances module v0.1
 *
 * Pure functions for Dutch 2026 housing and health allowance indications.
 * Mirrors the existing inline logic from toeslagen-calculator.astro.
 *
 * No DOM, no HTML, no formatting, no storage.
 */

/** Input for the allowance indication calculation. */
export interface AllowanceInput {
  /** Primary gross yearly income in EUR. */
  income: number;
  /** Optional partner gross yearly income in EUR. */
  partnerIncome?: number;
  /** Whether the household is a couple (true) or single (false). */
  isCouple: boolean;
  /** Monthly rent in EUR (for housing benefit calculation). */
  rent?: number;
}

/** Detailed result of an allowance indication calculation. */
export interface AllowanceResult {
  valid: boolean;
  error?: string;
  income: number;
  partnerIncome: number;
  totalIncome: number;
  isCouple: boolean;
  rent: number;
  rentBenefit: number;
  zorgBenefit: number;
}

import { resolveRule } from "../rules/resolver";

/** Data shape for a housing allowance Knowledge Object (e.g. nl.allowance.rent.2026). */
interface RentAllowanceData {
  allowance_type: string;
  currency: string;
  period: string;
  max_rent: number;
  base_rent_single: number;
  base_rent_couple: number;
  quality_discount_limit: number;
  cap_limit_one_or_two: number;
  income_threshold_single: number;
  income_threshold_couple: number;
  reduction_rate_single: number;
  reduction_rate_couple: number;
}

/** Official 2026 values for a household of one or two people aged 21 or older. */
const FALLBACK_RENT_2026 = {
  maxRent: 932.93,
  baseRent: { single: 202.52, couple: 200.71 },
  qualityDiscountLimit: 498.20,
  capLimit: 713.02,
  incomeThreshold: { single: 23425, couple: 31500 },
  reductionRate: { single: 0.27, couple: 0.22 },
} as const;

/**
 * 2026 zorgtoeslag table amounts (per month) from Dienst Toeslagen.
 * Each row lists the inclusive income threshold and the corresponding monthly amount.
 * Income must be at or below the threshold to qualify for that amount.
 */
const HEALTHCARE_ALLOWANCE_TABLE_2026 = {
  single: [
    { threshold: 29500, amount: 129 },
    { threshold: 30000, amount: 126 },
    { threshold: 30500, amount: 120 },
    { threshold: 31000, amount: 114 },
    { threshold: 31500, amount: 109 },
    { threshold: 32000, amount: 103 },
    { threshold: 32500, amount: 97 },
    { threshold: 33000, amount: 91 },
    { threshold: 33500, amount: 86 },
    { threshold: 34000, amount: 80 },
    { threshold: 34500, amount: 74 },
    { threshold: 35000, amount: 69 },
    { threshold: 35500, amount: 63 },
    { threshold: 36000, amount: 57 },
    { threshold: 36500, amount: 51 },
    { threshold: 37000, amount: 46 },
    { threshold: 37500, amount: 40 },
    { threshold: 38000, amount: 34 },
    { threshold: 38500, amount: 28 },
    { threshold: 39000, amount: 23 },
    { threshold: 39500, amount: 17 },
    { threshold: 40000, amount: 11 },
    { threshold: 40500, amount: 6 },
  ],
  couple: [
    { threshold: 29500, amount: 246 },
    { threshold: 30000, amount: 243 },
    { threshold: 30500, amount: 238 },
    { threshold: 31000, amount: 232 },
    { threshold: 31500, amount: 226 },
    { threshold: 32000, amount: 221 },
    { threshold: 32500, amount: 215 },
    { threshold: 33000, amount: 209 },
    { threshold: 33500, amount: 203 },
    { threshold: 34000, amount: 198 },
    { threshold: 34500, amount: 192 },
    { threshold: 35000, amount: 186 },
    { threshold: 35500, amount: 180 },
    { threshold: 36000, amount: 175 },
    { threshold: 36500, amount: 169 },
    { threshold: 37000, amount: 163 },
    { threshold: 37500, amount: 158 },
    { threshold: 38000, amount: 152 },
    { threshold: 38500, amount: 146 },
    { threshold: 39000, amount: 140 },
    { threshold: 39500, amount: 135 },
    { threshold: 40000, amount: 129 },
    { threshold: 40500, amount: 123 },
    { threshold: 41000, amount: 118 },
    { threshold: 41500, amount: 112 },
    { threshold: 42000, amount: 106 },
    { threshold: 42500, amount: 100 },
    { threshold: 43000, amount: 95 },
    { threshold: 43500, amount: 89 },
    { threshold: 44000, amount: 83 },
    { threshold: 44500, amount: 78 },
    { threshold: 45000, amount: 72 },
    { threshold: 45500, amount: 66 },
    { threshold: 46000, amount: 60 },
    { threshold: 46500, amount: 55 },
    { threshold: 47000, amount: 49 },
    { threshold: 47500, amount: 43 },
    { threshold: 48000, amount: 37 },
    { threshold: 48500, amount: 32 },
    { threshold: 49000, amount: 26 },
    { threshold: 49500, amount: 20 },
    { threshold: 50000, amount: 15 },
    { threshold: 50500, amount: 9 },
    { threshold: 51000, amount: 3 },
  ],
} as const;

const HEALTHCARE_ALLOWANCE_LIMIT_2026 = {
  single: 40857,
  couple: 51142,
} as const;

/**
 * Load the active 2026 housing allowance parameters via the Rule Resolver.
 * Falls back to the legacy hardcoded values if the resolver cannot resolve them.
 */
function loadRentAllowance2026() {
  const obj = resolveRule({
    type: "allowance_threshold",
    country: "NL",
    locale: "nl-NL",
    year: 2026,
    id: "nl.allowance.rent.2026",
  });

  if (obj?.data) {
    const data = obj.data as RentAllowanceData;
    if (
      typeof data.max_rent === "number" &&
      typeof data.base_rent_single === "number" &&
      typeof data.base_rent_couple === "number" &&
      typeof data.quality_discount_limit === "number" &&
      typeof data.cap_limit_one_or_two === "number" &&
      typeof data.income_threshold_single === "number" &&
      typeof data.income_threshold_couple === "number" &&
      typeof data.reduction_rate_single === "number" &&
      typeof data.reduction_rate_couple === "number"
    ) {
      return {
        maxRent: data.max_rent,
        baseRent: { single: data.base_rent_single, couple: data.base_rent_couple },
        qualityDiscountLimit: data.quality_discount_limit,
        capLimit: data.cap_limit_one_or_two,
        incomeThreshold: {
          single: data.income_threshold_single,
          couple: data.income_threshold_couple,
        },
        reductionRate: {
          single: data.reduction_rate_single,
          couple: data.reduction_rate_couple,
        },
      };
    }
  }

  return {
    ...FALLBACK_RENT_2026,
    baseRent: { ...FALLBACK_RENT_2026.baseRent },
    incomeThreshold: { ...FALLBACK_RENT_2026.incomeThreshold },
    reductionRate: { ...FALLBACK_RENT_2026.reductionRate },
  };
}

/** Active 2026 housing allowance parameters. */
const RENT_2026 = loadRentAllowance2026();

/**
 * Calculate the 2026 housing benefit for a one- or two-person household
 * aged 21 or older, before testing eligibility conditions outside this form.
 */
export function calculateRentBenefit(
  totalYearlyIncome: number,
  monthlyRent: number,
  isCouple: boolean,
): number {
  if (!Number.isFinite(totalYearlyIncome) || !Number.isFinite(monthlyRent)) {
    return 0;
  }
  if (monthlyRent <= 0) {
    return 0;
  }

  const rekenhuur = Math.min(monthlyRent, RENT_2026.maxRent);
  const baseRent = isCouple ? RENT_2026.baseRent.couple : RENT_2026.baseRent.single;
  if (rekenhuur <= baseRent) return 0;

  const partA = Math.max(0, Math.min(rekenhuur, RENT_2026.qualityDiscountLimit) - baseRent);
  const partB = Math.max(0, Math.min(rekenhuur, RENT_2026.capLimit) - RENT_2026.qualityDiscountLimit) * 0.65;
  const partC = Math.max(0, rekenhuur - RENT_2026.capLimit) * 0.4;
  const threshold = isCouple ? RENT_2026.incomeThreshold.couple : RENT_2026.incomeThreshold.single;
  const rate = isCouple ? RENT_2026.reductionRate.couple : RENT_2026.reductionRate.single;
  const correction = Math.max(0, totalYearlyIncome - threshold) * rate / 12;

  return Math.max(0, Math.floor(partA + partB + partC - correction));
}

/**
 * Calculate the 2026 health allowance (zorgtoeslag) indication using the
 * official Dienst Toeslagen 2026 table.
 *
 * Returns a monthly amount in EUR. The result is never negative.
 */
export function calculateHealthcareAllowance2026(
  totalYearlyIncome: number,
  isCouple: boolean,
): number {
  if (!Number.isFinite(totalYearlyIncome) || totalYearlyIncome < 0) {
    return 0;
  }

  const limit = isCouple
    ? HEALTHCARE_ALLOWANCE_LIMIT_2026.couple
    : HEALTHCARE_ALLOWANCE_LIMIT_2026.single;
  if (totalYearlyIncome > limit) {
    return 0;
  }

  const table = isCouple
    ? HEALTHCARE_ALLOWANCE_TABLE_2026.couple
    : HEALTHCARE_ALLOWANCE_TABLE_2026.single;
  for (const row of table) {
    if (totalYearlyIncome <= row.threshold) {
      return row.amount;
    }
  }

  return 0;
}

/**
 * Calculate the 2026 health allowance (zorgtoeslag) indication.
 * Delegates to the table-based 2026 implementation.
 */
export function calculateZorgBenefit(totalYearlyIncome: number, isCouple: boolean): number {
  return calculateHealthcareAllowance2026(totalYearlyIncome, isCouple);
}

function invalidAllowanceResult(error: string): AllowanceResult {
  return {
    valid: false,
    error,
    income: 0,
    partnerIncome: 0,
    totalIncome: 0,
    isCouple: false,
    rent: 0,
    rentBenefit: 0,
    zorgBenefit: 0,
  };
}

/**
 * Main entry point: calculate housing and health allowance indications.
 */
export function calculateAllowances(input: AllowanceInput): AllowanceResult {
  const income = Number.isFinite(input.income) ? input.income : 0;
  const rawPartnerIncome = Number.isFinite(input.partnerIncome) ? (input.partnerIncome ?? 0) : 0;
  const isCouple = input.isCouple === true;
  const partnerIncome = isCouple ? rawPartnerIncome : 0;
  const totalIncome = income + partnerIncome;
  const rent = Number.isFinite(input.rent) ? (input.rent ?? 0) : 0;

  if (income < 0 || partnerIncome < 0 || rent < 0) {
    return invalidAllowanceResult("Vul geldige, positieve bedragen in.");
  }

  const rentBenefit = calculateRentBenefit(totalIncome, rent, isCouple);
  const zorgBenefit = calculateZorgBenefit(totalIncome, isCouple);

  return {
    valid: true,
    income,
    partnerIncome,
    totalIncome,
    isCouple,
    rent,
    rentBenefit,
    zorgBenefit,
  };
}

// ============================================================================
// Zorgtoeslag 2027 — formula-based (Atlas Rule Resolver)
// ============================================================================

/** Input for the 2027 healthcare allowance (zorgtoeslag) indication. */
export interface HealthcareAllowance2027Input {
  /** Toetsingsinkomen (assessment income) of the applicant, in EUR per year. */
  income: number;
  /** Partner assessment income, only used when `hasPartner` is true. */
  partnerIncome?: number;
  /** Whether the household has a toeslagpartner. */
  hasPartner: boolean;
  /** Age of the applicant (18 or older). */
  age: number;
  /** Relevant wealth (rendementsgrondslag box 3) on 1 January 2027. */
  wealth: number;
  /** Whether the toeslagpartner is insured under the Zvw (only used when `hasPartner`). */
  partnerInsured?: boolean;
}

/** Detailed result of the 2027 healthcare allowance calculation. */
export interface HealthcareAllowance2027Result {
  /** True when the situation can be assessed (a monetary result is shown, even if zero). */
  assessable: boolean;
  status: "ok" | "invalid_input" | "under_18";
  /** Why a valid calculation produced zero, if applicable. */
  reason?: "income_above_limit" | "wealth_above_limit";
  /** Human-readable message for non-assessable situations. */
  error?: string;
  year: number;
  isCouple: boolean;
  totalIncome: number;
  age: number;
  wealth: number;
  partnerInsured: boolean;
  thresholdIncome: number;
  standardPremium: number;
  totalStandardPremium: number;
  normPremium: number;
  /** Indicative annual amount, rounded to whole euros. */
  annualAmount: number;
  /** Indicative monthly amount (1/12 of the annual amount, rounded down). */
  monthlyAmount: number;
  incomeLimit: number;
  wealthLimit: number;
}

/** Data shape for the 2027 healthcare allowance Knowledge Object. */
interface HealthcareAllowance2027Data {
  allowance_type: string;
  currency: string;
  period: string;
  standard_premium: number;
  reference_monthly_wage: number;
  threshold_income: number;
  norm_percentage_single: number;
  norm_percentage_couple: number;
  reduction_rate: number;
  income_limit_single: number;
  income_limit_couple: number;
  wealth_limit_single: number;
  wealth_limit_couple: number;
  max_monthly_single: number;
  max_monthly_couple: number;
}

const REQUIRED_HEALTH_2027_KEYS = [
  "standard_premium",
  "threshold_income",
  "norm_percentage_single",
  "norm_percentage_couple",
  "reduction_rate",
  "income_limit_single",
  "income_limit_couple",
  "wealth_limit_single",
  "wealth_limit_couple",
] as const;

/**
 * Load the 2027 healthcare allowance parameters via the Rule Resolver.
 *
 * There is deliberately no fallback to 2026 parameters: if the 2027 object is
 * missing or malformed, the calculation reports a non-assessable result instead
 * of silently applying the wrong year.
 */
function loadHealthcareAllowance2027(): HealthcareAllowance2027Data | undefined {
  const obj = resolveRule({
    type: "allowance_threshold",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.allowance.health.2027",
  });

  if (!obj?.data) return undefined;
  const data = obj.data as HealthcareAllowance2027Data;

  for (const key of REQUIRED_HEALTH_2027_KEYS) {
    if (typeof data[key] !== "number" || !Number.isFinite(data[key])) {
      return undefined;
    }
  }

  return data;
}

function emptyHealthcare2027(
  status: HealthcareAllowance2027Result["status"],
  error: string,
  input: HealthcareAllowance2027Input,
): HealthcareAllowance2027Result {
  const isCouple = input.hasPartner === true;
  const partnerIncome = isCouple && Number.isFinite(input.partnerIncome) ? (input.partnerIncome ?? 0) : 0;
  const income = Number.isFinite(input.income) ? input.income : 0;
  return {
    assessable: false,
    status,
    error,
    year: 2027,
    isCouple,
    totalIncome: income + partnerIncome,
    age: input.age,
    wealth: Number.isFinite(input.wealth) ? input.wealth : 0,
    partnerInsured: isCouple ? input.partnerInsured !== false : true,
    thresholdIncome: 0,
    standardPremium: 0,
    totalStandardPremium: 0,
    normPremium: 0,
    annualAmount: 0,
    monthlyAmount: 0,
    incomeLimit: 0,
    wealthLimit: 0,
  };
}

/**
 * Calculate the 2027 healthcare allowance (zorgtoeslag) using the official
 * formula loaded from the Knowledge Layer via the Rule Resolver.
 *
 * Formula (Wet op de zorgtoeslag / Handboek Dienst Toeslagen):
 *   normpremie = norm_percentage x drempelinkomen
 *              + reduction_rate x max(0, toetsingsinkomen - drempelinkomen)
 *   zorgtoeslag = standaardpremie - normpremie                    (alleen)
 *   zorgtoeslag = 2 x standaardpremie - normpremie                (met partner)
 *   zorgtoeslag = (2 x standaardpremie - normpremie) / 2          (partner niet verzekerd)
 *
 * A valid zero outcome (income or wealth above the official limit) is
 * distinguished from a non-assessable situation (invalid input, age under 18)
 * via `assessable` and `status`.
 */
export function calculateHealthcareAllowance2027(
  input: HealthcareAllowance2027Input,
): HealthcareAllowance2027Result {
  const params = loadHealthcareAllowance2027();
  if (!params) {
    return emptyHealthcare2027(
      "invalid_input",
      "De zorgtoeslagparameters voor 2027 zijn niet beschikbaar.",
      input,
    );
  }

  const isCouple = input.hasPartner === true;
  const income = Number.isFinite(input.income) ? input.income : NaN;
  const rawPartnerIncome = isCouple ? (input.partnerIncome ?? 0) : 0;
  const partnerIncome = Number.isFinite(rawPartnerIncome) ? rawPartnerIncome : NaN;
  const wealth = Number.isFinite(input.wealth) ? input.wealth : NaN;
  const age = Number.isFinite(input.age) ? input.age : NaN;

  if (!Number.isFinite(income) || !Number.isFinite(partnerIncome) || !Number.isFinite(wealth) || !Number.isFinite(age)) {
    return emptyHealthcare2027("invalid_input", "Vul geldige getallen in voor inkomen, vermogen en leeftijd.", input);
  }

  if (income < 0 || partnerIncome < 0 || wealth < 0) {
    return emptyHealthcare2027("invalid_input", "Inkomen en vermogen mogen niet negatief zijn.", input);
  }

  if (age < 18) {
    return emptyHealthcare2027("under_18", "Zorgtoeslag is voor personen van 18 jaar en ouder. Minderjarigen kunnen geen eigen zorgtoeslag aanvragen.", input);
  }

  const totalIncome = income + partnerIncome;
  const partnerInsured = isCouple ? input.partnerInsured !== false : true;

  const threshold = params.threshold_income;
  const normPercentage = isCouple ? params.norm_percentage_couple : params.norm_percentage_single;
  const standardPremium = params.standard_premium;
  const totalStandardPremium = isCouple ? standardPremium * 2 : standardPremium;

  // Dienst Toeslagen rounds the normpremie to whole euros before subtracting it
  // from the standard premium (verified against the official monthly tables).
  const normPremiumRaw =
    threshold * normPercentage + Math.max(0, totalIncome - threshold) * params.reduction_rate;
  const normPremium = Math.round(normPremiumRaw);

  let annualRaw = totalStandardPremium - normPremium;
  if (isCouple && !partnerInsured) {
    annualRaw = annualRaw / 2;
  }

  const incomeLimit = isCouple ? params.income_limit_couple : params.income_limit_single;
  const wealthLimit = isCouple ? params.wealth_limit_couple : params.wealth_limit_single;

  let reason: HealthcareAllowance2027Result["reason"];
  if (wealth > wealthLimit) {
    reason = "wealth_above_limit";
  } else if (totalIncome > incomeLimit) {
    reason = "income_above_limit";
  }

  const monthlyAmount = reason ? 0 : Math.floor(Math.max(0, annualRaw) / 12);
  const annualAmount = reason ? 0 : Math.round(Math.max(0, annualRaw));

  return {
    assessable: true,
    status: "ok",
    reason,
    year: 2027,
    isCouple,
    totalIncome,
    age,
    wealth,
    partnerInsured,
    thresholdIncome: threshold,
    standardPremium,
    totalStandardPremium,
    normPremium,
    annualAmount,
    monthlyAmount,
    incomeLimit,
    wealthLimit,
  };
}

// ============================================================================
// Huurtoeslag 2027 — formula-based (Atlas Rule Resolver)
// ============================================================================

/** Household size for the 2027 rent allowance calculation. `3` means 3 or more. */
export type RentAllowanceHouseholdSize = 1 | 2 | 3;

/** Input for the 2027 rent allowance (huurtoeslag) indication. */
export interface RentAllowance2027Input {
  /** Kale (net) monthly rent in EUR, excluding service costs. */
  rent: number;
  /** Age of the applicant (18 or older). */
  age: number;
  /** Number of people in the household (3 = three or more). */
  householdSize: RentAllowanceHouseholdSize;
  /** Whether someone in the household is 21 or older (relevant when the applicant is younger than 21). */
  hasOlderHouseholdMember?: boolean;
  /** Whether the applicant has a toeslagpartner (affects the wealth limit). */
  hasToeslagpartner: boolean;
  /** Annual assessment income (toetsingsinkomen) of the applicant. */
  income: number;
  /** Annual assessment income of the toeslagpartner (only when `hasToeslagpartner`). */
  partnerIncome?: number;
  /** Annual assessment income of other co-residents (medebewoners). */
  medebewonerIncome?: number;
  /** Combined wealth of applicant and toeslagpartner (rendementsgrondslag box 3) on 1 January 2027. */
  wealth: number;
  /** Whether there are co-residents (medebewoners) in addition to the partner. */
  hasMedebewoner?: boolean;
  /** Wealth of the co-resident with the highest wealth (each medebewoner is checked individually). */
  medebewonerMaxWealth?: number;
  /** Individual assessment incomes of co-resident children under 23 (or turning 23 in 2027). */
  childIncomes?: number[];
}

/** Detailed result of the 2027 rent allowance calculation. */
export interface RentAllowance2027Result {
  assessable: boolean;
  status: "ok" | "invalid_input" | "under_18";
  /** Why a valid calculation produced zero, if applicable. */
  reason?: "wealth_above_limit" | "rent_below_base_rent" | "income_too_high" | "below_minimum";
  error?: string;
  year: number;
  householdSize: number;
  totalIncome: number;
  age: number;
  wealth: number;
  rekenhuur: number;
  baseRent: number;
  qualityDiscountLimit: number;
  capLimit: number;
  maxRent: number;
  maxMonthlyAllowance: number;
  monthlyAmount: number;
  annualAmount: number;
  wealthLimit: number;
  childExemption: number;
}

/** Data shape for the 2027 rent allowance Knowledge Object. */
interface RentAllowance2027Data {
  allowance_type: string;
  currency: string;
  period: string;
  max_rent: number;
  youth_max_rent: number;
  base_rent_single: number;
  base_rent_multi: number;
  quality_discount_limit: number;
  cap_limit_one_or_two: number;
  cap_limit_three_or_more: number;
  income_threshold_single: number;
  income_threshold_multi: number;
  reduction_rate_single: number;
  reduction_rate_multi: number;
  wealth_limit_single: number;
  wealth_limit_multi: number;
  rate_100: number;
  rate_65: number;
  rate_40: number;
  minimum_yearly_benefit: number;
  wealth_limit_medebewoner: number;
  child_income_exemption: number;
}

const REQUIRED_RENT_2027_KEYS = [
  "max_rent",
  "youth_max_rent",
  "base_rent_single",
  "base_rent_multi",
  "quality_discount_limit",
  "cap_limit_one_or_two",
  "cap_limit_three_or_more",
  "income_threshold_single",
  "income_threshold_multi",
  "reduction_rate_single",
  "reduction_rate_multi",
  "wealth_limit_single",
  "wealth_limit_multi",
  "rate_100",
  "rate_65",
  "rate_40",
  "minimum_yearly_benefit",
  "wealth_limit_medebewoner",
  "child_income_exemption",
] as const;

/**
 * Load the 2027 rent allowance parameters via the Rule Resolver.
 * No fallback to 2026 parameters is applied.
 */
function loadRentAllowance2027(): RentAllowance2027Data | undefined {
  const obj = resolveRule({
    type: "allowance_threshold",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.allowance.rent.2027",
  });

  if (!obj?.data) return undefined;
  const data = obj.data as RentAllowance2027Data;

  for (const key of REQUIRED_RENT_2027_KEYS) {
    if (typeof data[key] !== "number" || !Number.isFinite(data[key])) {
      return undefined;
    }
  }

  return data;
}

function emptyRent2027(
  status: RentAllowance2027Result["status"],
  error: string,
  input: RentAllowance2027Input,
): RentAllowance2027Result {
  const income = Number.isFinite(input.income) ? input.income : 0;
  return {
    assessable: false,
    status,
    error,
    year: 2027,
    householdSize: input.householdSize,
    totalIncome: income,
    age: input.age,
    wealth: Number.isFinite(input.wealth) ? input.wealth : 0,
    rekenhuur: 0,
    baseRent: 0,
    qualityDiscountLimit: 0,
    capLimit: 0,
    maxRent: 0,
    maxMonthlyAllowance: 0,
    monthlyAmount: 0,
    annualAmount: 0,
    wealthLimit: 0,
    childExemption: 0,
  };
}

/**
 * Calculate the 2027 rent allowance (huurtoeslag) using the official formula
 * loaded from the Knowledge Layer via the Rule Resolver.
 *
 * Formula (Wet op de huurtoeslag, simplified since 2026):
 *   rekenhuur = min(kale huur, maximale huurgrens)
 *   maximale huurtoeslag =
 *       100% x max(0, min(rekenhuur, kwaliteitskortingsgrens) - basishuur)
 *     + 65% x max(0, min(rekenhuur, aftoppingsgrens) - kwaliteitskortingsgrens)
 *     + 40% x max(0, rekenhuur - aftoppingsgrens)
 *   huurtoeslag = maximale huurtoeslag
 *     - afbouw% / 12 x max(0, toetsingsinkomen - minimum-inkomensijkpunt)
 *
 * The annual amount is rounded arithmetically (half-up) to whole euros and is
 * then compared against the yearly minimum payout of € 24. The monthly amount
 * is the rounded annual amount divided by 12 (rounded half-up).
 *
 * Wealth: without a toeslagpartner the limit is € 39.480; with a toeslagpartner
 * the combined limit is € 78.960. Each additional co-resident (medebewoner) is
 * checked individually against € 39.480.
 *
 * Co-resident children under 23 (or turning 23 in 2027) receive an income
 * exemption of € 6.380 per child: only their income above that amount counts.
 */
export function calculateRentAllowance2027(
  input: RentAllowance2027Input,
): RentAllowance2027Result {
  const params = loadRentAllowance2027();
  if (!params) {
    return emptyRent2027("invalid_input", "De huurtoeslagparameters voor 2027 zijn niet beschikbaar.", input);
  }

  const rent = Number.isFinite(input.rent) ? input.rent : NaN;
  const age = Number.isFinite(input.age) ? input.age : NaN;
  const income = Number.isFinite(input.income) ? input.income : NaN;
  const rawPartnerIncome = input.partnerIncome ?? 0;
  const partnerIncome = Number.isFinite(rawPartnerIncome) ? rawPartnerIncome : NaN;
  const rawMedebewonerIncome = input.medebewonerIncome ?? 0;
  const medebewonerIncome = Number.isFinite(rawMedebewonerIncome) ? rawMedebewonerIncome : NaN;
  const wealth = Number.isFinite(input.wealth) ? input.wealth : NaN;
  const rawMedebewonerMaxWealth = input.medebewonerMaxWealth ?? 0;
  const medebewonerMaxWealth = Number.isFinite(rawMedebewonerMaxWealth) ? rawMedebewonerMaxWealth : NaN;
  const rawChildIncomes = input.childIncomes ?? [];
  const childIncomes = Array.isArray(rawChildIncomes) ? rawChildIncomes : [];
  const householdSize = input.householdSize;

  if (!Number.isFinite(rent) || !Number.isFinite(age) || !Number.isFinite(income) ||
      !Number.isFinite(partnerIncome) || !Number.isFinite(medebewonerIncome) ||
      !Number.isFinite(wealth) || !Number.isFinite(medebewonerMaxWealth)) {
    return emptyRent2027("invalid_input", "Vul geldige getallen in voor huur, inkomen, vermogen en leeftijd.", input);
  }

  if (rent < 0 || income < 0 || partnerIncome < 0 || medebewonerIncome < 0 ||
      wealth < 0 || medebewonerMaxWealth < 0) {
    return emptyRent2027("invalid_input", "Huur, inkomen en vermogen mogen niet negatief zijn.", input);
  }

  for (const childIncome of childIncomes) {
    if (!Number.isFinite(childIncome) || childIncome < 0) {
      return emptyRent2027("invalid_input", "Het inkomen van een kind moet een geldig, positief bedrag zijn.", input);
    }
  }

  if (age < 18) {
    return emptyRent2027("under_18", "Huurtoeslag is voor personen van 18 jaar en ouder. Minderjarigen kunnen geen eigen huurtoeslag aanvragen.", input);
  }

  if (householdSize !== 1 && householdSize !== 2 && householdSize !== 3) {
    return emptyRent2027("invalid_input", "Ongeldige huishoudgrootte.", input);
  }

  // Exemption for co-resident children under 23 (or turning 23 in 2027), applied per child.
  let childExemption = 0;
  let childrenContribution = 0;
  for (const childIncome of childIncomes) {
    childExemption += Math.min(childIncome, params.child_income_exemption);
    childrenContribution += Math.max(0, childIncome - params.child_income_exemption);
  }

  const totalIncome = income + partnerIncome + medebewonerIncome + childrenContribution;
  const isSingle = householdSize === 1;
  const isThreeOrMore = householdSize >= 3;

  // The youth rent limit applies when everyone in the household is younger than 21.
  const everyoneUnder21 = age < 21 && input.hasOlderHouseholdMember !== true;
  const maxRent = everyoneUnder21 ? params.youth_max_rent : params.max_rent;

  const rekenhuur = Math.min(rent, maxRent);
  const baseRent = isSingle ? params.base_rent_single : params.base_rent_multi;
  const qualityDiscountLimit = params.quality_discount_limit;
  const capLimit = isThreeOrMore ? params.cap_limit_three_or_more : params.cap_limit_one_or_two;

  const partA = Math.max(0, Math.min(rekenhuur, qualityDiscountLimit) - baseRent) * params.rate_100;
  const partB = Math.max(0, Math.min(rekenhuur, capLimit) - qualityDiscountLimit) * params.rate_65;
  const partC = Math.max(0, rekenhuur - capLimit) * params.rate_40;
  const maxMonthlyAllowance = partA + partB + partC;

  const incomeThreshold = isSingle ? params.income_threshold_single : params.income_threshold_multi;
  const reductionRate = isSingle ? params.reduction_rate_single : params.reduction_rate_multi;
  const correction = Math.max(0, totalIncome - incomeThreshold) * reductionRate / 12;

  const monthlyRaw = maxMonthlyAllowance - correction;
  const annualRaw = monthlyRaw * 12;
  const annualAmount = Math.round(Math.max(0, annualRaw));

  const wealthLimit = input.hasToeslagpartner ? params.wealth_limit_multi : params.wealth_limit_single;

  let reason: RentAllowance2027Result["reason"];
  if (wealth > wealthLimit || (input.hasMedebewoner === true && medebewonerMaxWealth > params.wealth_limit_medebewoner)) {
    reason = "wealth_above_limit";
  } else if (rekenhuur <= baseRent) {
    reason = "rent_below_base_rent";
  } else if (monthlyRaw <= 0) {
    reason = "income_too_high";
  } else if (annualAmount < params.minimum_yearly_benefit) {
    reason = "below_minimum";
  }

  const monthlyAmount = reason ? 0 : Math.round(annualAmount / 12);

  return {
    assessable: true,
    status: "ok",
    reason,
    year: 2027,
    householdSize,
    totalIncome,
    age,
    wealth,
    rekenhuur,
    baseRent,
    qualityDiscountLimit,
    capLimit,
    maxRent,
    maxMonthlyAllowance,
    monthlyAmount,
    annualAmount: reason ? 0 : annualAmount,
    wealthLimit,
    childExemption,
  };
}
