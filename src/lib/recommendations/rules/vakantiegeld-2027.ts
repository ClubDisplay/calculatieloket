import type { RecommendationInput, Recommendation } from "../types";
import { recommendationFromRegistry } from "../../calculators/registry";

/**
 * Recommendations for the Vakantiegeld 2027 calculator.
 *
 * All links use clean URLs without financial query parameters.
 */
export function vakantiegeld2027Rules(input: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [
    recommendationFromRegistry("bruto-netto-2027", {
      description: "Bereken een indicatie van je nettoloon in 2027.",
      url: "/bruto-netto-2027/",
      priority: 1,
      reason: "zelfde belastingjaar",
    }),
    recommendationFromRegistry("salaris", {
      description: "Vergelijk bruto bedragen en zie het netto effect.",
      url: "/salaris-calculator/",
      priority: 2,
      reason: "gerelateerd aan loon",
    }),
    recommendationFromRegistry("loonheffing", {
      description: "Bekijk hoe loonheffing wordt berekend.",
      url: "/loonheffing-berekenen-2026/",
      priority: 3,
      reason: "gerelateerd aan loonheffing",
    }),
  ];

  return recs;
}
