import type { RecommendationInput, Recommendation } from "../types";
import { recommendationFromRegistry } from "../../calculators/registry";

/**
 * Recommendations for the ZZP-uurtarief 2027 calculator.
 *
 * All links use clean URLs without financial query parameters.
 */
export function zzpUurtarief2027Rules(input: RecommendationInput): Recommendation[] {
  const recs: Recommendation[] = [
    recommendationFromRegistry("zzp", {
      description: "Bekijk je nettowinst en belastingdruk als zzp'er.",
      url: "/zzp-calculator/",
      priority: 1,
      reason: "gerelateerd aan zzp",
    }),
    recommendationFromRegistry("bruto-netto-2027", {
      description: "Vergelijk je zzp-uurtarief met loondienst in 2027.",
      url: "/bruto-netto-2027/",
      priority: 2,
      reason: "zelfde belastingjaar",
    }),
    recommendationFromRegistry("btw", {
      description: "Reken bedragen exclusief en inclusief btw om.",
      url: "/btw-calculator/",
      priority: 3,
      reason: "gerelateerd aan omzet",
    }),
  ];

  return recs;
}
