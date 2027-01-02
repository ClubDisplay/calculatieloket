/**
 * Atlas Calculator Engine — Payroll withholding (loonheffing) per month 2027.
 *
 * Calculates the estimated monthly loonheffing using the official 2027 "witte
 * maandloontabel" (Nederland, Standaard, jonger dan de AOW-leeftijd), loaded
 * from the Knowledge Layer via the Rule Resolver.
 *
 * The table lists, per tabelloon (fiscaal maandloon), the loonheffing without
 * loonheffingskorting, with loonheffingskorting and the verrekende
 * arbeidskorting. The official selection rule rounds the fiscal monthly wage
 * down to a multiple of the table step (€ 4,50).
 */

import { resolveRule } from "../rules/resolver";
import { generatedLargeData } from "../knowledge/generated-large-data";

/** A single row of the witte maandloontabel in whole cents. */
type WithholdingTableRow = [
  loonCents: number,
  zonderLhkCents: number,
  metLhkCents: number,
  verrekendeArbeidskortingCents: number,
];

/** Data shape for the 2027 payroll withholding Knowledge Object. */
interface PayrollWithholding2027Data {
  currency: string;
  period: string;
  step_cents: number;
  min_loon_cents: number;
  max_loon_cents: number;
  highest_bracket_rate: number;
  table_ref?: string;
}

interface PayrollWithholding2027Loaded {
  data: PayrollWithholding2027Data;
  table_cents: WithholdingTableRow[];
}

/** Input for the 2027 payroll withholding indication. */
export interface PayrollWithholding2027Input {
  /** Fiscal monthly wage (loon voor de loonheffing), in EUR. */
  fiscalMonthlyWage: number;
  /** Whether to apply the loonheffingskorting. */
  applyLoonheffingskorting: boolean;
}

/** Detailed result of the 2027 payroll withholding calculation. */
export interface PayrollWithholding2027Result {
  assessable: boolean;
  status: "ok" | "invalid_input";
  error?: string;
  year: number;
  fiscalMonthlyWage: number;
  /** The tabelloon actually used for the lookup (rounded down to the table step). */
  usedTabelloon: number;
  /** Withholding without loonheffingskorting (EUR). */
  loonheffingZonderLhk: number;
  /** Withholding with loonheffingskorting (EUR). */
  loonheffingMetLhk: number;
  /** Verrekende arbeidskorting for the used tabelloon (EUR). */
  verrekendeArbeidskorting: number;
  /** Withholding for the selected situation (EUR). */
  inhouding: number;
  /** Difference between without and with loonheffingskorting (EUR). */
  verschil: number;
  /** True when the wage is below the lowest tabelloon (no withholding). */
  belowMinTabelloon: boolean;
  /** True when the wage is above the highest tabelloon (highest-bracket rule). */
  aboveMaxTabelloon: boolean;
}

const STEP_EPSILON = 1e-6;

function loadPayrollWithholding2027(): PayrollWithholding2027Loaded | undefined {
  const obj = resolveRule({
    type: "payroll_withholding",
    country: "NL",
    locale: "nl-NL",
    year: 2027,
    id: "nl.payroll.withholding.monthly.2027",
  });

  if (!obj?.data) return undefined;
  const data = obj.data as PayrollWithholding2027Data;

  if (
    !Number.isFinite(data.step_cents) ||
    !Number.isFinite(data.min_loon_cents) ||
    !Number.isFinite(data.max_loon_cents) ||
    !Number.isFinite(data.highest_bracket_rate)
  ) {
    return undefined;
  }

  // The large table lives in the separately-generated `generated-large-data`
  // module so it is only bundled into this engine (and not the shared registry).
  const tableRef = data.table_ref ?? obj.id;
  const table_cents = generatedLargeData[tableRef] as WithholdingTableRow[] | undefined;
  if (!Array.isArray(table_cents) || table_cents.length === 0) {
    return undefined;
  }

  return { data, table_cents };
}

function emptyResult(
  error: string,
  input: PayrollWithholding2027Input,
): PayrollWithholding2027Result {
  return {
    assessable: false,
    status: "invalid_input",
    error,
    year: 2027,
    fiscalMonthlyWage: input.fiscalMonthlyWage,
    usedTabelloon: 0,
    loonheffingZonderLhk: 0,
    loonheffingMetLhk: 0,
    verrekendeArbeidskorting: 0,
    inhouding: 0,
    verschil: 0,
    belowMinTabelloon: false,
    aboveMaxTabelloon: false,
  };
}

/** Round a euro amount down to whole cents in favour of the employee. */
function floorToCents(value: number): number {
  return Math.floor(value * 100 + STEP_EPSILON) / 100;
}

/**
 * Calculate the estimated 2027 monthly loonheffing using the official witte
 * maandloontabel (Nederland, Standaard, jonger dan de AOW-leeftijd).
 *
 * The fiscal monthly wage is rounded down to the table step (€ 4,50). Wages
 * below the lowest tabelloon (€ 4,50) produce no withholding. Wages above
 * the highest tabelloon (€ 11.407,50) use the official rule: the highest
 * bracket rate (49,50%) over the excess, rounded down to cents, added to the
 * withholding at the highest tabelloon.
 */
export function calculatePayrollWithholding2027(
  input: PayrollWithholding2027Input,
): PayrollWithholding2027Result {
  const loaded = loadPayrollWithholding2027();
  if (!loaded) {
    return emptyResult("De witte maandloontabel voor 2027 is niet beschikbaar.", input);
  }

  const { data: params, table_cents } = loaded;

  const wage = input.fiscalMonthlyWage;
  if (!Number.isFinite(wage) || wage < 0) {
    return emptyResult("Vul een geldig fiscaal maandloon in (0 of hoger).", input);
  }

  const wageCents = Math.round(wage * 100);
  const step = params.step_cents;

  // Official selection rule (rekenvoorschriften stap 2): a fiscal monthly wage
  // above the highest tabelloon is NOT rounded down; otherwise it is rounded
  // down to a multiple of the table step.
  const aboveMax = wageCents > params.max_loon_cents;
  const tabelloonCents = aboveMax
    ? params.max_loon_cents
    : Math.floor(wageCents / step) * step;

  const belowMin = tabelloonCents < params.min_loon_cents;

  let zonderCents: number;
  let metCents: number;
  let akCents: number;

  if (belowMin) {
    // Below the lowest tabelloon there is no withholding.
    zonderCents = 0;
    metCents = 0;
    akCents = 0;
  } else if (aboveMax) {
    // Official rule for wages above the highest tabelloon: add the highest
    // bracket rate over the excess (actual wage minus highest tabelloon),
    // rounded down to cents, to the withholding at the highest tabelloon.
    const lastRow = table_cents[table_cents.length - 1];
    const excessCents = wageCents - params.max_loon_cents;
    const extra = Math.floor(excessCents * params.highest_bracket_rate + STEP_EPSILON);
    zonderCents = lastRow[1] + extra;
    metCents = lastRow[2] + extra;
    akCents = 0;
  } else {
    const index = (tabelloonCents - params.min_loon_cents) / step;
    const row = table_cents[index];
    if (!row || row[0] !== tabelloonCents) {
      return emptyResult("Het tabelloon kon niet worden gevonden in de tabel.", input);
    }
    zonderCents = row[1];
    metCents = row[2];
    akCents = row[3];
  }

  const loonheffingZonderLhk = zonderCents / 100;
  const loonheffingMetLhk = metCents / 100;
  const verrekendeArbeidskorting = akCents / 100;
  const inhouding = input.applyLoonheffingskorting ? loonheffingMetLhk : loonheffingZonderLhk;
  const verschil = Math.max(0, loonheffingZonderLhk - loonheffingMetLhk);

  return {
    assessable: true,
    status: "ok",
    year: 2027,
    fiscalMonthlyWage: wage,
    usedTabelloon: tabelloonCents / 100,
    loonheffingZonderLhk,
    loonheffingMetLhk,
    verrekendeArbeidskorting,
    inhouding,
    verschil,
    belowMinTabelloon: belowMin,
    aboveMaxTabelloon: aboveMax,
  };
}
