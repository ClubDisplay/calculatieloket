import { describe, expect, it } from "vitest";
import { knowledgeObjects } from "../../src/lib/knowledge/objects";

const ids = knowledgeObjects.map((object) => object.id);

const YEAR_BOUND_2026 = [
  "be.tax.income.2026",
  "be.tax.income.country_fallback.2026",
  "de.tax.income.2026",
  "fr.tax.income.2026",
  "es.tax.income.2026",
  "nl.allowance.health.2026",
  "nl.allowance.health",
  "nl.allowance.rent.2026",
  "nl.allowance.rent",
  "nl.import.costs.2026",
  "nl.mortgage.formula.2026",
  "nl.tax.ahk.2026",
  "nl.tax.ak.2026",
  "nl.tax.box1.2026",
  "nl.zzp.mkb_profit_exemption.2026",
  "nl.zzp.self_employed_deduction.2026",
  "nl.zzp.starter_deduction.2026",
] as const;

const MULTI_YEAR_OPEN_ENDED = [
  "be.vat.country_fallback",
  "be.vat.standard",
  "de.vat.standard",
  "es.vat.standard",
  "fr.vat.standard",
  "nl.import.bpm.manual",
  "nl.mortgage.annuity",
  "nl.vat.standard",
  "nl.allowance.health.2027",
  "nl.allowance.rent.2027",
  "nl.allowance.childbudget.2027",
  "nl.payroll.special-remuneration.2027",
  "nl.payroll.withholding.monthly.2027",
  "nl.tax.ahk.2027",
  "nl.tax.ak.2027",
  "nl.tax.box1.2027",
  "nl.tax.rate_adjustment.2027",
  "nl.zzp.health_insurance_contribution.2027",
  "nl.zzp.mkb_profit_exemption.2027",
  "nl.zzp.self_employed_deduction.2027",
  "nl.zzp.starter_deduction.2027",
] as const;

const RUNTIME_CALCULATOR_OBJECTS = [
  "nl.tax.box1.2026",
  "nl.tax.box1.2027",
  "nl.tax.ahk.2026",
  "nl.tax.ahk.2027",
  "nl.tax.ak.2026",
  "nl.tax.ak.2027",
  "nl.allowance.health.2027",
  "nl.allowance.rent.2026",
  "nl.allowance.rent.2027",
  "nl.allowance.childbudget.2027",
  "nl.payroll.special-remuneration.2027",
  "nl.payroll.withholding.monthly.2027",
  "nl.tax.rate_adjustment.2027",
  "nl.zzp.health_insurance_contribution.2027",
  "nl.zzp.mkb_profit_exemption.2027",
  "nl.zzp.self_employed_deduction.2027",
  "nl.zzp.starter_deduction.2027",
  "nl.mortgage.formula.2026",
  "nl.import.costs.2026",
  "nl.zzp.mkb_profit_exemption.2026",
  "nl.zzp.self_employed_deduction.2026",
  "nl.zzp.starter_deduction.2026",
  "nl.vat.standard",
] as const;

const RESOLVER_ONLY_INTERNATIONAL_OBJECTS = [
  "be.tax.income.2026",
  "be.tax.income.country_fallback.2026",
  "de.tax.income.2026",
  "be.vat.country_fallback",
  "be.vat.standard",
  "de.vat.standard",
  "es.vat.standard",
  "fr.vat.standard",
] as const;

const DOCUMENTARY_OBJECTS = [
  "nl.allowance.health.2026",
  "nl.allowance.health",
  "nl.allowance.rent",
  "nl.import.bpm.manual",
  "nl.mortgage.annuity",
] as const;

const DRAFT_DOCUMENTARY_OBJECTS = ["fr.tax.income.2026", "es.tax.income.2026"] as const;

describe("Knowledge Object year validity and runtime roles", () => {
  it("contains exactly 38 objects", () => {
    expect(knowledgeObjects).toHaveLength(38);
    expect(new Set(ids).size).toBe(38);
  });

  it("closes every year-bound 2026 object after 31 December 2026", () => {
    for (const id of YEAR_BOUND_2026) {
      const object = knowledgeObjects.find((candidate) => candidate.id === id);
      expect(object, id).toBeDefined();
      expect(object?.effective_until, id).toBe("2026-12-31");
    }
  });

  it("keeps multi-year and current 2027 objects open-ended", () => {
    for (const id of MULTI_YEAR_OPEN_ENDED) {
      const object = knowledgeObjects.find((candidate) => candidate.id === id);
      expect(object, id).toBeDefined();
      expect(object?.effective_until, id).toBeNull();
    }
  });

  it("starts the three 2027 tax objects on 1 January 2027", () => {
    for (const id of ["nl.tax.box1.2027", "nl.tax.ahk.2027", "nl.tax.ak.2027"]) {
      const object = knowledgeObjects.find((candidate) => candidate.id === id);
      expect(object?.effective_from).toBe("2027-01-01");
      expect(object?.status).toBe("active");
    }
  });

  it("starts the 2027 healthcare allowance object on 1 January 2027", () => {
    const object = knowledgeObjects.find((candidate) => candidate.id === "nl.allowance.health.2027");
    expect(object).toBeDefined();
    expect(object?.effective_from).toBe("2027-01-01");
    expect(object?.effective_until).toBeNull();
    expect(object?.status).toBe("active");
  });

  it("starts the 2027 rent allowance object on 1 January 2027", () => {
    const object = knowledgeObjects.find((candidate) => candidate.id === "nl.allowance.rent.2027");
    expect(object).toBeDefined();
    expect(object?.effective_from).toBe("2027-01-01");
    expect(object?.effective_until).toBeNull();
    expect(object?.status).toBe("active");
  });

  it("starts the 2027 child budget object on 1 January 2027", () => {
    const object = knowledgeObjects.find((candidate) => candidate.id === "nl.allowance.childbudget.2027");
    expect(object).toBeDefined();
    expect(object?.effective_from).toBe("2027-01-01");
    expect(object?.effective_until).toBeNull();
    expect(object?.status).toBe("active");
  });

  it("starts the 2027 special remuneration object on 1 January 2027", () => {
    const object = knowledgeObjects.find((candidate) => candidate.id === "nl.payroll.special-remuneration.2027");
    expect(object).toBeDefined();
    expect(object?.effective_from).toBe("2027-01-01");
    expect(object?.effective_until).toBeNull();
    expect(object?.status).toBe("active");
  });

  it("starts the 2027 payroll withholding object on 1 January 2027", () => {
    const object = knowledgeObjects.find((candidate) => candidate.id === "nl.payroll.withholding.monthly.2027");
    expect(object).toBeDefined();
    expect(object?.effective_from).toBe("2027-01-01");
    expect(object?.effective_until).toBeNull();
    expect(object?.status).toBe("active");
  });

  it("keeps French and Spanish income tax objects in draft status", () => {
    for (const id of DRAFT_DOCUMENTARY_OBJECTS) {
      const object = knowledgeObjects.find((candidate) => candidate.id === id);
      expect(object?.status).toBe("draft");
    }
  });

  it("documents which objects are runtime, resolver-only, documentary or draft", () => {
    const expected = [
      ...RUNTIME_CALCULATOR_OBJECTS,
      ...RESOLVER_ONLY_INTERNATIONAL_OBJECTS,
      ...DOCUMENTARY_OBJECTS,
      ...DRAFT_DOCUMENTARY_OBJECTS,
    ];
    expect([...expected].sort()).toEqual([...ids].sort());
  });
});
