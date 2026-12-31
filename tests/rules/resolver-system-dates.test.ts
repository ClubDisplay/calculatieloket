import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import { calculateBox1Tax, calculateNetIncomeEstimate } from "../../src/lib/calculators/tax";

const scenarios = [
  { iso: "2026-12-31T12:00:00Z" },
  { iso: "2027-01-01T12:00:00Z" },
  { iso: "2028-01-01T12:00:00Z" },
] as const;

describe("Rule Resolver across simulated system dates", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each(scenarios)("keeps explicit years isolated on %s", ({ iso }) => {
    vi.setSystemTime(new Date(iso));

    const historical = resolveRule({
      type: "tax_bracket",
      country: "NL",
      locale: "nl-NL",
      year: 2026,
      id: "nl.tax.box1.2026",
    });
    expect(historical?.id).toBe("nl.tax.box1.2026");

    const current = resolveRule({
      type: "tax_bracket",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.tax.box1.2027",
    });
    expect(current?.id).toBe("nl.tax.box1.2027");

    const multiYear = resolveRule({
      type: "vat_rate",
      country: "NL",
      locale: "nl-NL",
      year: 2028,
    });
    expect(multiYear?.id).toBe("nl.vat.standard");
  });

  it.each(scenarios)("uses only the requested year for automatic selection on %s", ({ iso }) => {
    vi.setSystemTime(new Date(iso));

    const automatic2026 = resolveRule({
      type: "tax_bracket",
      country: "NL",
      locale: "nl-NL",
      year: 2026,
    });
    expect(automatic2026?.id).toBe("nl.tax.box1.2026");

    const automatic2027 = resolveRule({
      type: "tax_bracket",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
    });
    expect(automatic2027?.id).toBe("nl.tax.box1.2027");

    const automatic2028 = resolveRule({
      type: "tax_bracket",
      country: "NL",
      locale: "nl-NL",
      year: 2028,
    });
    expect(automatic2028).toBeUndefined();
  });

  it.each(scenarios)("keeps the 2026 calculation available on %s", ({ iso }) => {
    vi.setSystemTime(new Date(iso));
    expect(calculateBox1Tax(1000, 2026)).toBeCloseTo(357.5, 8);
  });

  it("returns the 2027 calculation only for the requested 2027 year", () => {
    vi.setSystemTime(new Date("2027-01-01T12:00:00Z"));
    expect(calculateBox1Tax(1000, 2027)).toBeCloseTo(358.4, 8);
  });

  it("handles a missing 2028 rule without NaN or a misleading result", () => {
    vi.setSystemTime(new Date("2028-01-01T12:00:00Z"));

    expect(() => calculateBox1Tax(1000, 2028)).toThrowError("Missing Box 1 rules for 2028");
    expect(() =>
      calculateNetIncomeEstimate({
        grossMonthlySalary: 3000,
        pensionAmount: 150,
        applyLoonheffingskorting: true,
      }, 2028),
    ).toThrowError("Missing Box 1 rules for 2028");
  });

  it("preserves deliberate historical version selection within effective dates", () => {
    vi.setSystemTime(new Date("2028-01-01T12:00:00Z"));

    const historical = resolveRule({
      type: "vat_rate",
      country: "NL",
      locale: "nl-NL",
      year: 2026,
      id: "nl.vat.standard",
      version: "2026-01-01",
    });
    expect(historical?.id).toBe("nl.vat.standard");

    const closedRule = resolveRule({
      type: "tax_credit",
      country: "NL",
      locale: "nl-NL",
      year: 2027,
      id: "nl.tax.ahk.2026",
      version: "2026-01-01",
    });
    expect(closedRule).toBeUndefined();
  });
});
