import type { RecommendationInput, Recommendation } from "../types";
import { recommendationFromRegistry } from "../../calculators/registry";

/**
 * Recommendations for the Loonheffing 2027 calculator.
 *
 * All links use clean URLs without financial query parameters.
 */
export function loonheffing2027Rules(input: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [
    recommendationFromRegistry("bruto-netto-2027", {
      description: "Bereken een indicatie van je nettoloon in 2027.",
      url: "/bruto-netto-2027/",
      priority: 1,
      reason: "zelfde belastingjaar",
    }),
    recommendationFromRegistry("vakantiegeld-2027", {
      description: "Bereken bruto en netto vakantiegeld voor 2027.",
      url: "/vakantiegeld-berekenen-2027/",
      priority: 2,
      reason: "gerelateerd aan loonheffing",
    }),
    recommendationFromRegistry("salaris", {
      description: "Vergelijk bruto bedragen en zie het netto effect.",
      url: "/salaris-calculator/",
      priority: 3,
      reason: "gerelateerd aan loon",
    }),
  ];

  return recs;
}
