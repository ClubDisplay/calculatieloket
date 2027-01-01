import type { RecommendationInput, Recommendation } from "../types";
import { recommendationFromRegistry } from "../../calculators/registry";

/**
 * Recommendations for the Kindgebonden budget 2027 calculator.
 *
 * All links use clean URLs without financial query parameters.
 */
export function kindgebondenBudget2027Rules(input: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [
    recommendationFromRegistry("toeslagen", {
      description: "Bereken ook een indicatie van huurtoeslag en zorgtoeslag.",
      url: "/toeslagen-calculator/",
      priority: 1,
      reason: "gerelateerde toeslag",
    }),
    recommendationFromRegistry("zorgtoeslag-2027", {
      description: "Bereken een indicatie van je zorgtoeslag in 2027.",
      url: "/zorgtoeslag-berekenen-2027/",
      priority: 2,
      reason: "gerelateerde toeslag",
    }),
    recommendationFromRegistry("huurtoeslag-2027", {
      description: "Bereken een indicatie van je huurtoeslag in 2027.",
      url: "/huurtoeslag-berekenen-2027/",
      priority: 3,
      reason: "gerelateerde toeslag",
    }),
  ];

  return recs;
}
