import { getIncomeTaxRules, type TaxYear } from "./tax";
import { formatEuro, formatNumber } from "../format/currency";

/** The rate table uses the same resolved data as the calculator engine. */
export function taxBracketDisplay(year: TaxYear) {
  let previous = 0;
  return getIncomeTaxRules(year).brackets.map(({ upTo, rate }) => {
    const label = previous === 0 ? `Tot ${formatEuro(upTo)}` :
      Number.isFinite(upTo) ? `Meer dan ${formatEuro(previous)} t/m ${formatEuro(upTo)}` : `Boven ${formatEuro(previous)}`;
    previous = upTo;
    return { label, rate: `${formatNumber(rate * 100, 2)}%` };
  });
}
