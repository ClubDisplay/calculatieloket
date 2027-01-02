import type { RecommendationRule } from "./types";
import { incomeRules } from "./rules/income";
import { btwRules } from "./rules/btw";
import { mortgageRules } from "./rules/mortgage";
import { zzpRules } from "./rules/zzp";
import { allowancesRules } from "./rules/allowances";
import { zorgtoeslag2027Rules } from "./rules/zorgtoeslag-2027";
import { huurtoeslag2027Rules } from "./rules/huurtoeslag-2027";
import { kindgebondenBudget2027Rules } from "./rules/kindgebonden-budget-2027";
import { vakantiegeld2027Rules } from "./rules/vakantiegeld-2027";
import { loonheffing2027Rules } from "./rules/loonheffing-2027";
import { zzpUurtarief2027Rules } from "./rules/zzp-uurtarief-2027";
import { importCostsRules } from "./rules/import-costs";
import { vacationPayRules } from "./rules/vacation-pay";

export const recommendationRegistry: Record<string, RecommendationRule> = {
  "bruto-netto": incomeRules,
  salaris: incomeRules,
  btw: btwRules,
  "btw-terugrekenen": btwRules,
  "btw-inclusief-exclusief": btwRules,
  hypotheek: mortgageRules,
  zzp: zzpRules,
  toeslagen: allowancesRules,
  "zorgtoeslag-2027": zorgtoeslag2027Rules,
  "huurtoeslag-2027": huurtoeslag2027Rules,
  "kindgebonden-budget-2027": kindgebondenBudget2027Rules,
  "vakantiegeld-2027": vakantiegeld2027Rules,
  "loonheffing-2027": loonheffing2027Rules,
  "zzp-uurtarief-2027": zzpUurtarief2027Rules,
  "auto-importkosten": importCostsRules,
  vakantiegeld: vacationPayRules,
};
