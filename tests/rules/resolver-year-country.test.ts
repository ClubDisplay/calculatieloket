import { describe, expect, it } from "vitest";
import { resolveRuleFromRegistry } from "../../src/lib/rules/resolver";
import type { KnowledgeObject } from "../../src/lib/knowledge/types";

function fixture(overrides: Partial<KnowledgeObject>): KnowledgeObject {
  return {
    id: "nl.test.rule",
    type: "tax_bracket",
    country: "NL",
    locale: "nl-NL",
    title: "Synthetic test rule",
    description: "Synthetic test rule without fiscal values",
    status: "active",
    effective_from: "2026-01-01",
    effective_until: null,
    authority: { level: "internal", name: "Atlas test" },
    sources: [{ label: "Atlas synthetic fixture", url: "https://example.com", authority_level: "internal" }],
    relationships: [],
    used_by: [],
    version: "2026-01-01",
    tags: ["test"],
    notes: "No fiscal data",
    data: { marker: "default" },
    ...overrides,
  };
}

const lookup = (year: number, id?: string, country = "NL", locale = "nl-NL") => ({
  type: "tax_bracket" as const,
  country,
  locale,
  year,
  id,
});

describe("Rule Resolver year validity", () => {
  it("accepts a valid 2026 rule for a 2026 request", () => {
    const result = resolveRuleFromRegistry(lookup(2026, "nl.test.2026"), [fixture({ id: "nl.test.2026" })]);
    expect(result?.id).toBe("nl.test.2026");
  });

  it("accepts a valid 2027 rule for a 2027 request", () => {
    const result = resolveRuleFromRegistry(lookup(2027, "nl.test.2027"), [fixture({ id: "nl.test.2027", effective_from: "2027-01-01" })]);
    expect(result?.id).toBe("nl.test.2027");
  });

  it("rejects an explicit 2026 ID for a 2027 request even with an open end date", () => {
    const result = resolveRuleFromRegistry(lookup(2027, "nl.test.2026"), [fixture({ id: "nl.test.2026" })]);
    expect(result).toBeUndefined();
  });

  it("rejects an explicit 2027 ID for a 2026 request", () => {
    const result = resolveRuleFromRegistry(lookup(2026, "nl.test.2027"), [fixture({ id: "nl.test.2027", effective_from: "2027-01-01" })]);
    expect(result).toBeUndefined();
  });

  it("also excludes year-bound IDs during automatic selection", () => {
    const registry = [
      fixture({ id: "nl.test.2025", effective_from: "2025-01-01", effective_until: "2025-12-31" }),
      fixture({ id: "nl.test.2026" }),
    ];
    expect(resolveRuleFromRegistry(lookup(2027), registry)).toBeUndefined();
  });

  it("returns undefined for a missing rule instead of substituting another year", () => {
    const result = resolveRuleFromRegistry(lookup(2027, "nl.test.2027"), [fixture({ id: "nl.test.2026" })]);
    expect(result).toBeUndefined();
  });

  it("uses the most recently effective rule when valid periods overlap", () => {
    const registry = [
      fixture({ id: "nl.test.2025", effective_from: "2025-01-01", effective_until: "2025-12-31" }),
      fixture({ id: "nl.test.2026", effective_from: "2026-01-01", effective_until: "2026-12-31" }),
    ];
    const result = resolveRuleFromRegistry(lookup(2026), registry);
    expect(result?.id).toBe("nl.test.2026");
  });

  it("treats effective_from and effective_until as inclusive dates", () => {
    const registry = [fixture({ id: "nl.test.2026", effective_from: "2026-01-01", effective_until: "2026-12-31" })];
    expect(resolveRuleFromRegistry(lookup(2026), registry)?.id).toBe("nl.test.2026");
    expect(resolveRuleFromRegistry(lookup(2025), registry)).toBeUndefined();
    expect(resolveRuleFromRegistry(lookup(2027), registry)).toBeUndefined();
  });

  it("allows a multi-year rule without a year suffix or end date", () => {
    const registry = [fixture({ id: "nl.test.multi", effective_from: "2026-01-01", effective_until: null })];
    expect(resolveRuleFromRegistry(lookup(2026), registry)?.id).toBe("nl.test.multi");
    expect(resolveRuleFromRegistry(lookup(2027), registry)?.id).toBe("nl.test.multi");
  });

  it("preserves a deliberate historical version selection when its period is open", () => {
    const registry = [fixture({ id: "nl.test.2025", version: "2025-01-01", effective_until: null })];
    const result = resolveRuleFromRegistry({ ...lookup(2026, "nl.test.2025"), version: "2025-01-01" }, registry);
    expect(result?.id).toBe("nl.test.2025");
  });

  it("rejects a year-bound ID with a version when its effective period has ended", () => {
    const registry = [fixture({ id: "nl.test.2026", version: "2026-01-01", effective_until: "2026-12-31" })];
    const result = resolveRuleFromRegistry({ ...lookup(2027, "nl.test.2026"), version: "2026-01-01" }, registry);
    expect(result).toBeUndefined();
  });
});

describe("Rule Resolver status and country integrity", () => {
  it("returns undefined for the wrong country", () => {
    const result = resolveRuleFromRegistry(lookup(2026, "nl.test.2026", "DE", "de-DE"), [fixture({ id: "nl.test.2026" })]);
    expect(result).toBeUndefined();
  });

  it("excludes draft objects", () => {
    const result = resolveRuleFromRegistry(lookup(2026, "nl.test.2026"), [fixture({ id: "nl.test.2026", status: "draft" })]);
    expect(result).toBeUndefined();
  });

  it.each([
    ["NL", "nl-NL", "nl.test.2026"],
    ["DE", "de-DE", "de.test.2026"],
    ["FR", "fr-FR", "fr.test.2026"],
    ["ES", "es-ES", "es.test.2026"],
  ] as const)("keeps %s rules isolated from other countries", (country, locale, id) => {
    const registry = [
      fixture({ id: "nl.test.2026", country: "NL", locale: "nl-NL", data: { marker: "NL" } }),
      fixture({ id: "de.test.2026", country: "DE", locale: "de-DE", data: { marker: "DE" } }),
      fixture({ id: "fr.test.2026", country: "FR", locale: "fr-FR", data: { marker: "FR" } }),
      fixture({ id: "es.test.2026", country: "ES", locale: "es-ES", data: { marker: "ES" } }),
    ];
    const result = resolveRuleFromRegistry(lookup(2026, id, country, locale), registry);
    expect(result?.id).toBe(id);
    expect(result?.country).toBe(country);
    expect(result?.data?.marker).toBe(country);
  });

  it("does not activate foreign draft objects through a matching country and year", () => {
    const registry = [
      fixture({ id: "fr.test.2026", country: "FR", locale: "fr-FR", status: "draft" }),
      fixture({ id: "es.test.2026", country: "ES", locale: "es-ES", status: "draft" }),
    ];
    expect(resolveRuleFromRegistry(lookup(2026, "fr.test.2026", "FR", "fr-FR"), registry)).toBeUndefined();
    expect(resolveRuleFromRegistry(lookup(2026, "es.test.2026", "ES", "es-ES"), registry)).toBeUndefined();
  });
});
