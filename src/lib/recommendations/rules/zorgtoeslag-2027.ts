import type { RecommendationInput, Recommendation } from "../types";
import { recommendationFromRegistry } from "../../calculators/registry";

/**
 * Recommendations for the Zorgtoeslag 2027 calculator.
 *
 * The assessment income (toetsingsinkomen) is not the same as a gross salary:
 * it includes items such as holiday allowance and may be slightly higher. We
 * therefore link to the salary calculator with a clean URL (no prefilled amount)
 * so we never pass the assessment income as a gross salary, and we keep all
 * crawlable links free of financial query parameters.
 */
export function zorgtoeslag2027Rules(input: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [
    recommendationFromRegistry("bruto-netto-2027", {
      description:
        "Bereken een indicatie van je nettoloon in 2027. Je toetsingsinkomen kan afwijken van je bruto salaris.",
      url: "/bruto-netto-2027/",
      priority: 1,
      reason: "zelfde belastingjaar",
    }),
    recommendationFromRegistry("toeslagen", {
      description: "Bekijk ook een indicatie van huurtoeslag naast je zorgtoeslag.",
      url: "/toeslagen-calculator/",
      priority: 2,
      reason: "gerelateerde toeslag",
    }),
  ];

  return recs;
}
