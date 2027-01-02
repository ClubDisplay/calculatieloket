/**
 * Atlas Calculator Engine — ZZP-uurtarief 2027.
 *
 * Berekent vanuit een gewenst netto privé-inkomen het benodigde uurtarief voor
 * een Nederlandse zelfstandige (jonger dan de AOW-leeftijd, ondernemer voor de
 * inkomstenbelasting, zonder ander inkomen). Hergebruikt de bestaande Box 1-,
 * algemene heffingskorting- en arbeidskorting-functies uit `tax.ts` voor 2027.
 *
 * De ZZP-specifieke parameters (zelfstandigenaftrek, startersaftrek,
 * mkb-winstvrijstelling, bijdrage Zvw en tariefsaanpassing) komen uit de
 * Knowledge Layer via de Rule Resolver. Geen hardcoded tarieven en geen
 * 2026-fallback.
 */

import {
  calculateBox1Tax,
  calculateGeneralTaxCredit,
  calculateLabourTaxCredit,
} from "./tax";
import { resolveRule } from "../rules/resolver";

interface EntrepreneurDeductionData {
  amount?: number;
}

interface ProfitExemptionData {
  rate?: number;
}

interface HealthInsuranceContributionData {
  rate?: number;
  max_income?: number;
}

interface RateAdjustmentData {
  percentage?: number;
  threshold?: number;
  capped_rate?: number;
}

interface Zzp2027Rules {
  selfEmployedAmount: number;
  starterAmount: number;
  mkbRate: number;
  zvwRate: number;
  zvwMaxIncome: number;
  rateAdjustmentPercentage: number;
  rateAdjustmentThreshold: number;
}

/** Input for the ZZP-uurtarief 2027 reverse calculation. */
export interface ZzpUurtarief2027Input {
  /** Gewenst netto privé-inkomen per maand (EUR). */
  desiredNetMonthly: number;
  /** Aantal werkweken per jaar. */
  workWeeksPerYear: number;
  /** Werkuren per week. */
  hoursPerWeek: number;
  /** Rekenwijze voor declarabele uren. */
  billableMode: "percentage" | "hours";
  /** Declarabel percentage (0–100), bij billableMode = percentage. */
  billablePercentage?: number;
  /** Declarabele uren per jaar, bij billableMode = hours. */
  billableHours?: number;
  /** Jaarlijkse zakelijke kosten exclusief verrekenbare btw (EUR). */
  yearlyBusinessCosts: number;
  /** Gewenste pensioenreservering per maand (EUR). */
  pensionReservationMonthly: number;
  /** Gewenste AOV-reservering per maand (EUR). */
  aovReservationMonthly: number;
  /** Voldoet aan de voorwaarden zelfstandigenaftrek (incl. urencriterium). */
  applySelfEmployedDeduction: boolean;
  /** Voldoet aan de voorwaarden startersaftrek. */
  applyStarterDeduction: boolean;
}

/** Volledige uitsplitsing van een ZZP-berekening bij een gegeven winst. */
export interface ZzpUurtarief2027Breakdown {
  profit: number;
  selfEmployedDeduction: number;
  starterDeduction: number;
  totalEntrepreneurDeductions: number;
  mkbExemptionAmount: number;
  taxableProfit: number;
  incomeTax: number;
  rateAdjustment: number;
  generalTaxCredit: number;
  labourTaxCredit: number;
  totalTaxDue: number;
  zvwBasis: number;
  zvwContribution: number;
  yearlyPension: number;
  yearlyAov: number;
  netYearly: number;
  netMonthly: number;
}

/** Resultaat van de ZZP-uurtarief 2027 reverse berekening. */
export interface ZzpUurtarief2027Result extends ZzpUurtarief2027Breakdown {
  valid: boolean;
  error?: string;
  requiredHourlyRate: number;
  requiredYearlyRevenue: number;
  totalWorkHours: number;
  totalBillableHours: number;
  yearlyCosts: number;
  iterations: number;
}

const DEFAULT_MAX_ITERATIONS = 80;
const DEFAULT_TOLERANCE = 0.5;
const DEFAULT_MAX_REVENUE = 5_000_000;

export function loadZzp2027Rules(): Zzp2027Rules | undefined {
  const selfEmployed = resolveRule({
    type: "entrepreneur_deduction",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.zzp.self_employed_deduction.2027",
  });
  const starter = resolveRule({
    type: "entrepreneur_deduction",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.zzp.starter_deduction.2027",
  });
  const mkb = resolveRule({
    type: "profit_exemption",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.zzp.mkb_profit_exemption.2027",
  });
  const zvw = resolveRule({
    type: "health_insurance_contribution",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.zzp.health_insurance_contribution.2027",
  });
  const rateAdj = resolveRule({
    type: "rate_adjustment",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.tax.rate_adjustment.2027",
  });

  const selfEmployedAmount = (selfEmployed?.data as EntrepreneurDeductionData | undefined)?.amount;
  const starterAmount = (starter?.data as EntrepreneurDeductionData | undefined)?.amount;
  const mkbRate = (mkb?.data as ProfitExemptionData | undefined)?.rate;
  const zvwRate = (zvw?.data as HealthInsuranceContributionData | undefined)?.rate;
  const zvwMaxIncome = (zvw?.data as HealthInsuranceContributionData | undefined)?.max_income;
  const rateAdjPct = (rateAdj?.data as RateAdjustmentData | undefined)?.percentage;
  const rateAdjThreshold = (rateAdj?.data as RateAdjustmentData | undefined)?.threshold;

  if (
    !Number.isFinite(selfEmployedAmount) ||
    !Number.isFinite(starterAmount) ||
    !Number.isFinite(mkbRate) ||
    !Number.isFinite(zvwRate) ||
    !Number.isFinite(zvwMaxIncome) ||
    !Number.isFinite(rateAdjPct) ||
    !Number.isFinite(rateAdjThreshold)
  ) {
    return undefined;
  }

  return {
    selfEmployedAmount: selfEmployedAmount as number,
    starterAmount: starterAmount as number,
    mkbRate: mkbRate as number,
    zvwRate: zvwRate as number,
    zvwMaxIncome: zvwMaxIncome as number,
    rateAdjustmentPercentage: rateAdjPct as number,
    rateAdjustmentThreshold: rateAdjThreshold as number,
  };
}

function emptyResult(error: string): ZzpUurtarief2027Result {
  return {
    valid: false,
    error,
    requiredHourlyRate: 0,
    requiredYearlyRevenue: 0,
    totalWorkHours: 0,
    totalBillableHours: 0,
    yearlyCosts: 0,
    profit: 0,
    selfEmployedDeduction: 0,
    starterDeduction: 0,
    totalEntrepreneurDeductions: 0,
    mkbExemptionAmount: 0,
    taxableProfit: 0,
    incomeTax: 0,
    rateAdjustment: 0,
    generalTaxCredit: 0,
    labourTaxCredit: 0,
    totalTaxDue: 0,
    zvwBasis: 0,
    zvwContribution: 0,
    yearlyPension: 0,
    yearlyAov: 0,
    netYearly: 0,
    netMonthly: 0,
    iterations: 0,
  };
}

/**
 * Tariefsaanpassing aftrekposten bij een hoog inkomen (2027).
 *
 * Wanneer de winst (inkomen zonder aftrekposten) boven de drempel ligt, wordt
 * het deel van de aftrekposten dat in de hoogste schijf valt beperkt met het
 * percentage van de tariefsaanpassing. Het bedrag wordt bij de belasting geteld.
 */
function calculateRateAdjustment(
  profit: number,
  totalDeductions: number,
  rules: Zzp2027Rules,
): number {
  if (profit <= rules.rateAdjustmentThreshold) return 0;
  const inHighestBracket = Math.max(0, Math.min(totalDeductions, profit - rules.rateAdjustmentThreshold));
  return rules.rateAdjustmentPercentage * inHighestBracket;
}

/**
 * Berekent de volledige uitsplitsing bij een gegeven winst (vóór
 * ondernemersaftrek). Winst is omzet minus zakelijke kosten.
 */
export function calculateBreakdown(
  profit: number,
  input: ZzpUurtarief2027Input,
  rules: Zzp2027Rules,
): ZzpUurtarief2027Breakdown {
  const winst = Math.max(0, profit);

  // De startersaftrek is een verhoging van de zelfstandigenaftrek en vereist
  // daarom dat aan de voorwaarden van de zelfstandigenaftrek wordt voldaan.
  // Ongeldige combinaties worden zo voorkomen.
  const applySelf = input.applySelfEmployedDeduction || input.applyStarterDeduction;

  // 1. Zelfstandigenaftrek: maximaal € 900, begrensd tot de winst. Bij
  //    toepassing van de startersaftrek vervalt de winstbegrenzing en geldt de
  //    volledige zelfstandigenaftrek (officiële startersuitzondering).
  const selfEmployedDeduction = applySelf
    ? input.applyStarterDeduction
      ? rules.selfEmployedAmount
      : Math.min(rules.selfEmployedAmount, winst)
    : 0;

  // 2. Startersaftrek: € 10, opgeteld bij de zelfstandigenaftrek (kan verlies
  //    veroorzaken bij lage winst — de startersuitzondering).
  const starterDeduction = input.applyStarterDeduction ? rules.starterAmount : 0;
  const totalEntrepreneurDeductions = selfEmployedDeduction + starterDeduction;

  // 3. Mkb-winstvrijstelling: 12,7% van de winst na ondernemersaftrek. Ook bij
  //    negatieve winst wordt het percentage toegepast, waardoor het fiscale
  //    verlies wordt verkleind.
  const profitAfterDeductions = winst - totalEntrepreneurDeductions;
  const mkbExemptionAmount = rules.mkbRate * profitAfterDeductions;

  // 4. Belastbare winst (kan negatief zijn bij een fiscaal verlies).
  const taxableProfit = profitAfterDeductions - mkbExemptionAmount;

  // 5. Inkomstenbelasting (Box 1) over de belastbare winst.
  const incomeTax = calculateBox1Tax(Math.max(0, taxableProfit), 2027);

  // 6. Tariefsaanpassing over ondernemersaftrek + mkb-winstvrijstelling.
  const totalDeductions = totalEntrepreneurDeductions + mkbExemptionAmount;
  const rateAdjustment = calculateRateAdjustment(winst, totalDeductions, rules);

  // 7. Algemene heffingskorting over het verzamelinkomen (belastbare winst).
  const generalTaxCredit = calculateGeneralTaxCredit(Math.max(0, taxableProfit), 2027);

  // 8. Arbeidskorting over de winst vóór ondernemersaftrek en mkb-winstvrijstelling.
  const labourTaxCredit = calculateLabourTaxCredit(winst, 2027);

  // 9. Te betalen belasting (nooit negatief door heffingskortingen).
  const totalTaxDue = Math.max(0, incomeTax + rateAdjustment - generalTaxCredit - labourTaxCredit);

  // 10. Bijdrage Zvw: over de belastbare winst na ondernemersaftrek en
  //     mkb-winstvrijstelling (Zvw-grondslag), begrensd op € 0 en het maximum.
  const zvwBasis = Math.max(0, taxableProfit);
  const zvwContribution = rules.zvwRate * Math.min(zvwBasis, rules.zvwMaxIncome);

  // 11. Reserveringen en netto beschikbaar inkomen.
  const yearlyPension = input.pensionReservationMonthly * 12;
  const yearlyAov = input.aovReservationMonthly * 12;
  const netYearly = winst - totalTaxDue - zvwContribution - yearlyPension - yearlyAov;
  const netMonthly = netYearly / 12;

  return {
    profit: winst,
    selfEmployedDeduction,
    starterDeduction,
    totalEntrepreneurDeductions,
    mkbExemptionAmount,
    taxableProfit,
    incomeTax,
    rateAdjustment,
    generalTaxCredit,
    labourTaxCredit,
    totalTaxDue,
    zvwBasis,
    zvwContribution,
    yearlyPension,
    yearlyAov,
    netYearly,
    netMonthly,
  };
}

/**
 * Berekent de volledige uitsplitsing bij een gegeven winst (vóór
 * ondernemersaftrek). Nuttig voor onafhankelijke toetsing en de vergelijking
 * van scenario's.
 */
export function calculateZzp2027FromProfit(
  profit: number,
  input: ZzpUurtarief2027Input,
): ZzpUurtarief2027Breakdown | { error: string } {
  const rules = loadZzp2027Rules();
  if (!rules) return { error: "De ZZP-parameters voor 2027 zijn niet beschikbaar." };
  return calculateBreakdown(profit, input, rules);
}

/**
 * Berekent het benodigde uurtarief en de bijbehorende uitsplitsing voor 2027.
 *
 * Gebruikt een binaire zoekmethode op de winst, rekening houdend met de
 * progressieve belasting, heffingskortingen, tariefsaanpassing en de bijdrage
 * Zvw. Het netto-inkomen na reserveringen wordt vergeleken met het gewenste
 * netto privé-inkomen.
 */
export function calculateZzpUurtarief2027(
  input: ZzpUurtarief2027Input,
): ZzpUurtarief2027Result {
  const rules = loadZzp2027Rules();
  if (!rules) {
    return emptyResult("De ZZP-parameters voor 2027 zijn niet beschikbaar.");
  }

  // Validatie van de invoer.
  if (!Number.isFinite(input.desiredNetMonthly) || input.desiredNetMonthly < 0) {
    return emptyResult("Vul een geldig gewenst netto privé-inkomen in (0 of hoger).");
  }
  if (!Number.isFinite(input.workWeeksPerYear) || input.workWeeksPerYear <= 0 || input.workWeeksPerYear > 53) {
    return emptyResult("Het aantal werkweken moet tussen 1 en 53 liggen.");
  }
  if (!Number.isFinite(input.hoursPerWeek) || input.hoursPerWeek <= 0 || input.hoursPerWeek > 168) {
    return emptyResult("Het aantal werkuren per week moet tussen 1 en 168 liggen.");
  }
  if (!Number.isFinite(input.yearlyBusinessCosts) || input.yearlyBusinessCosts < 0) {
    return emptyResult("Vul geldige jaarlijkse zakelijke kosten in (0 of hoger).");
  }
  if (!Number.isFinite(input.pensionReservationMonthly) || input.pensionReservationMonthly < 0) {
    return emptyResult("Vul een geldige pensioenreservering in (0 of hoger).");
  }
  if (!Number.isFinite(input.aovReservationMonthly) || input.aovReservationMonthly < 0) {
    return emptyResult("Vul een geldige AOV-reservering in (0 of hoger).");
  }

  const totalWorkHours = input.workWeeksPerYear * input.hoursPerWeek;

  let totalBillableHours: number;
  if (input.billableMode === "percentage") {
    const pct = input.billablePercentage;
    if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
      return emptyResult("Het declarabel percentage moet tussen 0 en 100 liggen.");
    }
    totalBillableHours = Math.round((totalWorkHours * pct) / 100);
  } else {
    const hours = input.billableHours;
    if (!Number.isFinite(hours) || hours < 0) {
      return emptyResult("Vul geldige declarabele uren in (0 of hoger).");
    }
    totalBillableHours = Math.round(hours);
  }

  if (totalBillableHours <= 0) {
    return emptyResult("Het aantal declarabele uren moet groter zijn dan 0.");
  }
  if (totalBillableHours > totalWorkHours) {
    return emptyResult("Het aantal declarabele uren kan niet hoger zijn dan het aantal werkuren.");
  }

  const desiredNetYearly = input.desiredNetMonthly * 12;

  // Binaire zoek naar de winst die het gewenste netto-inkomen oplevert.
  let low = 0;
  let high = Math.max(1, (desiredNetYearly + input.yearlyBusinessCosts) * 4);

  const target = desiredNetYearly;
  for (let i = 0; i < DEFAULT_MAX_ITERATIONS; i++) {
    const mid = (low + high) / 2;
    const b = calculateBreakdown(mid, input, rules);
    const diff = b.netYearly - target;

    if (Math.abs(diff) < DEFAULT_TOLERANCE) {
      return finalize(mid, b, input, totalWorkHours, totalBillableHours, rules, i + 1);
    }
    if (diff < 0) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const winst = (low + high) / 2;
  const b = calculateBreakdown(winst, input, rules);
  return finalize(winst, b, input, totalWorkHours, totalBillableHours, rules, DEFAULT_MAX_ITERATIONS);
}

function finalize(
  winst: number,
  breakdown: ZzpUurtarief2027Breakdown,
  input: ZzpUurtarief2027Input,
  totalWorkHours: number,
  totalBillableHours: number,
  rules: Zzp2027Rules,
  iterations: number,
): ZzpUurtarief2027Result {
  const requiredYearlyRevenue = winst + input.yearlyBusinessCosts;
  const requiredHourlyRate = requiredYearlyRevenue / totalBillableHours;

  // Rond het uurtarief naar BOVEN af op centen, zodat het weergegeven tarief het
  // gewenste netto-inkomen niet onbedoeld te laag laat uitkomen. Daarna wordt het
  // beschikbare netto-inkomen opnieuw berekend op basis van het afgeronde tarief.
  const roundedHourlyRate = Math.ceil(requiredHourlyRate * 100) / 100;
  const checkRevenue = roundedHourlyRate * totalBillableHours;
  const checkWinst = checkRevenue - input.yearlyBusinessCosts;
  const checkBreakdown = calculateBreakdown(checkWinst, input, rules);

  return {
    valid: true,
    requiredHourlyRate: roundedHourlyRate,
    requiredYearlyRevenue: checkRevenue,
    totalWorkHours,
    totalBillableHours,
    yearlyCosts: input.yearlyBusinessCosts,
    ...checkBreakdown,
    iterations,
  };
}
