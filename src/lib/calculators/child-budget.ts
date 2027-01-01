/**
 * Atlas Calculator Engine — Kindgebonden budget 2027 module.
 *
 * Pure functions for the Dutch 2027 child budget (kindgebonden budget)
 * indication. Parameters are loaded from the Knowledge Layer via the Rule
 * Resolver; no hardcoded fiscal parameters, no fallback to another year.
 */

import { resolveRule } from "../rules/resolver";

/** A child in the household, described by birth month and year. */
export interface ChildBudgetChild {
  /** Birth month (1 = January, 12 = December). */
  birthMonth: number;
  /** Birth year (e.g. 2015). */
  birthYear: number;
}

/** Input for the 2027 child budget indication. */
export interface ChildBudget2027Input {
  /** Whether the applicant has a toeslagpartner. */
  hasToeslagpartner: boolean;
  /** Annual assessment income (toetsingsinkomen) of the applicant. */
  income: number;
  /** Annual assessment income of the toeslagpartner (only when `hasToeslagpartner`). */
  partnerIncome?: number;
  /** Relevant wealth on 1 January 2027 (including wealth of minor children). */
  wealth: number;
  /** Children under consideration (may be empty). */
  children: ChildBudgetChild[];
}

/** Detailed result of the 2027 child budget calculation. */
export interface ChildBudget2027Result {
  assessable: boolean;
  status: "ok" | "invalid_input";
  /** Why a valid calculation produced zero, if applicable. */
  reason?: "no_children" | "wealth_above_limit" | "income_too_high" | "below_minimum";
  error?: string;
  year: number;
  totalIncome: number;
  wealth: number;
  hasToeslagpartner: boolean;
  childCount: number;
  totalChildMonths: number;
  monthsWithEligibleChild: number;
  incomeThreshold: number;
  wealthLimit: number;
  baseAmount: number;
  ageIncreaseAmount: number;
  singleParentSupplement: number;
  maxAnnual: number;
  reductionAmount: number;
  annualAmount: number;
  monthlyAmount: number;
}

/** Data shape for the 2027 child budget Knowledge Object. */
interface ChildBudget2027Data {
  allowance_type: string;
  currency: string;
  period: string;
  base_amount_per_child: number;
  age_increase_12_15: number;
  age_increase_16_17: number;
  single_parent_supplement: number;
  income_threshold_single: number;
  income_threshold_couple: number;
  reduction_rate: number;
  wealth_limit_single: number;
  wealth_limit_couple: number;
  minimum_yearly_benefit: number;
}

const REQUIRED_CHILDBUDGET_2027_KEYS = [
  "base_amount_per_child",
  "age_increase_12_15",
  "age_increase_16_17",
  "single_parent_supplement",
  "income_threshold_single",
  "income_threshold_couple",
  "reduction_rate",
  "wealth_limit_single",
  "wealth_limit_couple",
  "minimum_yearly_benefit",
] as const;

/** Load the 2027 child budget parameters via the Rule Resolver. */
function loadChildBudget2027(): ChildBudget2027Data | undefined {
  const obj = resolveRule({
    type: "allowance_threshold",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.allowance.childbudget.2027",
  });

  if (!obj?.data) return undefined;
  const data = obj.data as ChildBudget2027Data;

  for (const key of REQUIRED_CHILDBUDGET_2027_KEYS) {
    if (typeof data[key] !== "number" || !Number.isFinite(data[key])) {
      return undefined;
    }
  }

  return data;
}

function emptyChildBudget2027(
  error: string,
  input: ChildBudget2027Input,
): ChildBudget2027Result {
  const income = Number.isFinite(input.income) ? input.income : 0;
  const partnerIncome = Number.isFinite(input.partnerIncome) ? (input.partnerIncome ?? 0) : 0;
  return {
    assessable: false,
    status: "invalid_input",
    error,
    year: 2027,
    totalIncome: input.hasToeslagpartner ? income + partnerIncome : income,
    wealth: Number.isFinite(input.wealth) ? input.wealth : 0,
    hasToeslagpartner: input.hasToeslagpartner === true,
    childCount: Array.isArray(input.children) ? input.children.length : 0,
    totalChildMonths: 0,
    monthsWithEligibleChild: 0,
    incomeThreshold: 0,
    wealthLimit: 0,
    baseAmount: 0,
    ageIncreaseAmount: 0,
    singleParentSupplement: 0,
    maxAnnual: 0,
    reductionAmount: 0,
    annualAmount: 0,
    monthlyAmount: 0,
  };
}

/**
 * Effective age of a child in a given month, applying the official rule
 * (article 5 Awir / Handboek par. 1.6 en 1.10):
 * - birth: the child counts from the following calendar month;
 * - 12th and 16th birthday: the increase applies from the following month;
 * - 18th birthday: the birthday month is the last eligible month.
 *
 * Only the birth month and year are required; the day of birth is not needed
 * because every transition takes effect at a calendar-month boundary.
 */
function effectiveAge(child: ChildBudgetChild, month: number): number {
  return month > child.birthMonth ? 2027 - child.birthYear : 2027 - child.birthYear - 1;
}

/**
 * Calculate the 2027 child budget (kindgebonden budget) using the official
 * formula loaded from the Knowledge Layer via the Rule Resolver.
 *
 * Formula (Wet op het kindgebonden budget):
 *   jaarbedrag = (kinderen x basisbedrag) + (kinderen 12-15 x verhoging)
 *              + (kinderen 16-17 x verhoging) + (alleenstaandeouderkop)
 *   vermindering = 8,05% x max(0, toetsingsinkomen - drempelinkomen)
 *   kindgebonden budget = jaarbedrag - vermindering
 *
 * The annual amount is rounded arithmetically (half-up) to whole euros and then
 * compared against the yearly minimum payout of € 24. The monthly amount is the
 * rounded annual amount divided by 12.
 */
export function calculateChildBudget2027(
  input: ChildBudget2027Input,
): ChildBudget2027Result {
  const params = loadChildBudget2027();
  if (!params) {
    return emptyChildBudget2027("De kindgebonden-budgetparameters voor 2027 zijn niet beschikbaar.", input);
  }

  const income = Number.isFinite(input.income) ? input.income : NaN;
  const rawPartnerIncome = input.partnerIncome ?? 0;
  const partnerIncome = Number.isFinite(rawPartnerIncome) ? rawPartnerIncome : NaN;
  const wealth = Number.isFinite(input.wealth) ? input.wealth : NaN;
  const children = Array.isArray(input.children) ? input.children : [];

  if (!Number.isFinite(income) || !Number.isFinite(partnerIncome) || !Number.isFinite(wealth)) {
    return emptyChildBudget2027("Vul geldige getallen in voor inkomen en vermogen.", input);
  }

  if (income < 0 || partnerIncome < 0 || wealth < 0) {
    return emptyChildBudget2027("Inkomen en vermogen mogen niet negatief zijn.", input);
  }

  for (const child of children) {
    if (!child || !Number.isFinite(child.birthMonth) || !Number.isFinite(child.birthYear)) {
      return emptyChildBudget2027("Vul voor elk kind een geldig geboortejaar en een geboortemaand in.", input);
    }
    if (child.birthMonth < 1 || child.birthMonth > 12) {
      return emptyChildBudget2027("De geboortemaand moet tussen 1 en 12 liggen.", input);
    }
    if (child.birthYear < 2005 || child.birthYear > 2027) {
      // Children born before 2005 are already adults (18+) and contribute nothing;
      // children born after 2027 are not yet born in the calculation year.
      return emptyChildBudget2027("Het geboortejaar van een kind moet tussen 2005 en 2027 liggen.", input);
    }
  }

  const hasToeslagpartner = input.hasToeslagpartner === true;
  const totalIncome = hasToeslagpartner ? income + partnerIncome : income;

  let totalChildMonths = 0;
  let totalMonths12to15 = 0;
  let totalMonths16to17 = 0;
  const monthHasEligibleChild = new Array(12).fill(false);

  for (const child of children) {
    for (let month = 1; month <= 12; month++) {
      const age = effectiveAge(child, month);
      if (age < 0 || age >= 18) continue;

      monthHasEligibleChild[month - 1] = true;
      totalChildMonths++;
      if (age >= 12 && age <= 15) {
        totalMonths12to15++;
      } else if (age >= 16 && age <= 17) {
        totalMonths16to17++;
      }
    }
  }

  const monthsWithEligibleChild = monthHasEligibleChild.filter(Boolean).length;

  // Count months first, then multiply, to avoid floating-point drift.
  const baseAmount = (totalChildMonths * params.base_amount_per_child) / 12;
  const ageIncreaseAmount =
    (totalMonths12to15 * params.age_increase_12_15 + totalMonths16to17 * params.age_increase_16_17) / 12;

  // The ALO-kop is only paid in months where there is no toeslagpartner AND at
  // least one child is eligible for the child budget.
  const singleParentSupplement = !hasToeslagpartner
    ? (monthsWithEligibleChild * params.single_parent_supplement) / 12
    : 0;
  const maxAnnual = baseAmount + ageIncreaseAmount + singleParentSupplement;

  const incomeThreshold = hasToeslagpartner ? params.income_threshold_couple : params.income_threshold_single;
  const wealthLimit = hasToeslagpartner ? params.wealth_limit_couple : params.wealth_limit_single;

  // Inkomensafbouw per kalendermaand (artikel 2 lid 11 Wkb / Handboek par. 1.10):
  // het jaarlijkse afbouwbedrag wordt gedeeld door 12 en per maand toegepast op
  // het maandmaximum. Een negatief maandbedrag wordt op nul begrensd zodat maanden
  // zonder aanspraak niet worden verrekend met maanden met aanspraak.
  const annualReduction = params.reduction_rate * Math.max(0, totalIncome - incomeThreshold);
  const monthlyReduction = annualReduction / 12;

  // Tel de per maand begrensde afbouw op en trek die af van het (precies berekende)
  // maximale jaarbedrag. Zo blijft een maand zonder aanspraak op nul begrensd en
  // wordt hij niet verrekend met maanden met aanspraak, en blijft het resultaat
  // bij een afbouw van nul exact gelijk aan het maximale jaarbedrag.
  let effectiveReduction = 0;
  for (let month = 1; month <= 12; month++) {
    if (!monthHasEligibleChild[month - 1]) continue;

    let monthlyMax = 0;
    for (const child of children) {
      const age = effectiveAge(child, month);
      if (age < 0 || age >= 18) continue;
      monthlyMax += params.base_amount_per_child / 12;
      if (age >= 12 && age <= 15) {
        monthlyMax += params.age_increase_12_15 / 12;
      } else if (age >= 16 && age <= 17) {
        monthlyMax += params.age_increase_16_17 / 12;
      }
    }
    if (!hasToeslagpartner) {
      monthlyMax += params.single_parent_supplement / 12;
    }

    effectiveReduction += Math.min(monthlyReduction, monthlyMax);
  }

  const reductionAmount = effectiveReduction;
  const annualRaw = maxAnnual - reductionAmount;
  const annualAmount = Math.round(Math.max(0, annualRaw));

  let reason: ChildBudget2027Result["reason"];
  if (wealth > wealthLimit) {
    reason = "wealth_above_limit";
  } else if (monthsWithEligibleChild === 0) {
    reason = "no_children";
  } else if (annualRaw <= 1e-9) {
    // Fully phased out (or floating-point noise close to zero).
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
    totalIncome,
    wealth,
    hasToeslagpartner,
    childCount: children.length,
    totalChildMonths,
    monthsWithEligibleChild,
    incomeThreshold,
    wealthLimit,
    baseAmount,
    ageIncreaseAmount,
    singleParentSupplement,
    maxAnnual,
    reductionAmount,
    annualAmount: reason ? 0 : annualAmount,
    monthlyAmount,
  };
}
