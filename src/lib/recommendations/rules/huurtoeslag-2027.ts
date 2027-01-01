import type { RecommendationInput, Recommendation } from "../types";
import { recommendationFromRegistry } from "../../calculators/registry";

/**
 * Recommendations for the Huurtoeslag 2027 calculator.
 *
 * All links use clean URLs without financial query parameters: the assessment
 * income (toetsingsinkomen) is not the same as a gross salary, so we never pass
 * it to another calculator as a prefilled amount.
 */
export function huurtoeslag2027Rules(input: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [
    recommendationFromRegistry("zorgtoeslag-2027", {
      description: "Bereken ook een indicatie van je zorgtoeslag in 2027.",
      url: "/zorgtoeslag-berekenen-2027/",
      priority: 1,
      reason: "gerelateerde toeslag",
    }),
    recommendationFromRegistry("toeslagen", {
      description: "Bereken huurtoeslag en zorgtoeslag samen in één overzicht.",
      url: "/toeslagen-calculator/",
      priority: 2,
      reason: "gecombineerde toeslagen",
    }),
    recommendationFromRegistry("bruto-netto-2027", {
      description: "Bereken een indicatie van je nettoloon in 2027.",
      url: "/bruto-netto-2027/",
      priority: 3,
      reason: "zelfde belastingjaar",
    }),
  ];

  return recs;
}
