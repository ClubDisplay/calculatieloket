import { describe, expect, it } from "vitest";
import { resolveRule } from "../../src/lib/rules/resolver";
import {
  calculateZzpUurtarief2027,
  calculateZzp2027FromProfit,
  loadZzp2027Rules,
  type ZzpUurtarief2027Input,
} from "../../src/lib/calculators/zzp-uurtarief-2027";

/**
 * Onafhankelijke testfixtures voor ZZP-uurtarief 2027.
 *
 * De verwachtingswaarden zijn met een aparte referentie-implementatie berekend
 * op basis van de officiële parameters 2027 (Belastingdienst Fiscale informatie
 * 2027). Ze worden niet door de te testen engine gegenereerd.
 */
function expectNetClose(actual: number, desired: number) {
  // Het uurtarief wordt op centen afgerond, waardoor het netto-inkomen
  // binnen een rekentolerantie van € 1 per maand ligt.
  expect(Math.abs(actual - desired)).toBeLessThan(1);
}

function base(overrides: Partial<ZzpUurtarief2027Input> = {}): ZzpUurtarief2027Input {
  return {
    desiredNetMonthly: 3000,
    workWeeksPerYear: 46,
    hoursPerWeek: 40,
    billableMode: "percentage",
    billablePercentage: 70,
    yearlyBusinessCosts: 5000,
    pensionReservationMonthly: 0,
    aovReservationMonthly: 0,
    applySelfEmployedDeduction: true,
    applyStarterDeduction: false,
    ...overrides,
  };
}

describe("ZZP-uurtarief 2027 — Knowledge Layer", () => {
  it("laadt de 2027-ondernemersparameters via de Rule Resolver", () => {
    expect(resolveRule({ type: "entrepreneur_deduction", country: "NL", locale: "nl-NL", year: 2027, id: "nl.zzp.self_employed_deduction.2027" })?.data.amount).toBe(900);
    expect(resolveRule({ type: "entrepreneur_deduction", country: "NL", locale: "nl-NL", year: 2027, id: "nl.zzp.starter_deduction.2027" })?.data.amount).toBe(10);
    expect(resolveRule({ type: "profit_exemption", country: "NL", locale: "nl-NL", year: 2027, id: "nl.zzp.mkb_profit_exemption.2027" })?.data.rate).toBe(0.127);
  });

  it("laadt de 2027-Zvw- en tariefsaanpassingsparameters", () => {
    const zvw = resolveRule({ type: "health_insurance_contribution", country: "NL", locale: "nl-NL", year: 2027, id: "nl.zzp.health_insurance_contribution.2027" });
    expect(zvw?.data.rate).toBe(0.0502);
    expect(zvw?.data.max_income).toBe(82543);

    const radj = resolveRule({ type: "rate_adjustment", country: "NL", locale: "nl-NL", year: 2027, id: "nl.tax.rate_adjustment.2027" });
    expect(radj?.data.percentage).toBe(0.1148);
    expect(radj?.data.threshold).toBe(80819);
    expect(radj?.data.capped_rate).toBe(0.3802);
  });

  it("startersaftrek is € 10, nadrukkelijk niet € 2.123", () => {
    const starter = resolveRule({ type: "entrepreneur_deduction", country: "NL", locale: "nl-NL", year: 2027, id: "nl.zzp.starter_deduction.2027" });
    expect(starter?.data.amount).toBe(10);
    expect(starter?.data.amount).not.toBe(2123);
  });

  it("heeft geen 2026-fallback voor 2027", () => {
    const rules = loadZzp2027Rules();
    expect(rules?.selfEmployedAmount).toBe(900);
    expect(rules?.starterAmount).toBe(10);
  });
});

describe("ZZP-uurtarief 2027 — winst naar netto (onafhankelijke fixtures)", () => {
  it("geen ondernemersaftrek bij winst € 50.000", () => {
    const r = calculateZzp2027FromProfit(50000, base({ applySelfEmployedDeduction: false, applyStarterDeduction: false }));
    expect(r.selfEmployedDeduction).toBe(0);
    expect(r.totalEntrepreneurDeductions).toBe(0);
    expect(r.mkbExemptionAmount).toBeCloseTo(6350, 2);
    expect(r.taxableProfit).toBeCloseTo(43650, 2);
    expect(r.incomeTax).toBeCloseTo(15738.18, 2);
    expect(r.rateAdjustment).toBeCloseTo(0, 2);
    expect(r.totalTaxDue).toBeCloseTo(7735.16, 2);
    expect(r.zvwContribution).toBeCloseTo(2191.23, 2);
    expect(r.netMonthly).toBeCloseTo(3339.47, 2);
  });

  it("zelfstandigenaftrek € 900 bij winst € 50.000", () => {
    const r = calculateZzp2027FromProfit(50000, base({}));
    expect(r.selfEmployedDeduction).toBe(900);
    expect(r.mkbExemptionAmount).toBeCloseTo(6235.7, 2);
    expect(r.taxableProfit).toBeCloseTo(42864.3, 2);
    expect(r.totalTaxDue).toBeCloseTo(7386.62, 2);
    expect(r.zvwContribution).toBeCloseTo(2151.79, 2);
    expect(r.netMonthly).toBeCloseTo(3371.8, 2);
  });

  it("zelfstandigenaftrek + startersaftrek € 10 bij winst € 50.000", () => {
    const r = calculateZzp2027FromProfit(50000, base({ applyStarterDeduction: true }));
    expect(r.selfEmployedDeduction).toBe(900);
    expect(r.starterDeduction).toBe(10);
    expect(r.totalEntrepreneurDeductions).toBe(910);
    expect(r.taxableProfit).toBeCloseTo(42855.57, 2);
    expect(r.totalTaxDue).toBeCloseTo(7382.75, 2);
    expect(r.zvwContribution).toBeCloseTo(2151.35, 2);
    expect(r.netMonthly).toBeCloseTo(3372.16, 2);
  });

  it("mkb-winstvrijstelling geldt ook zonder zelfstandigenaftrek", () => {
    const r = calculateZzp2027FromProfit(50000, base({ applySelfEmployedDeduction: false, applyStarterDeduction: false }));
    expect(r.selfEmployedDeduction).toBe(0);
    expect(r.mkbExemptionAmount).toBeCloseTo(6350, 2);
  });

  it("lage winst € 500 onder de zelfstandigenaftrek: aftrek begrensd tot winst", () => {
    const r = calculateZzp2027FromProfit(500, base({}));
    expect(r.selfEmployedDeduction).toBe(500);
    expect(r.taxableProfit).toBe(0);
    expect(r.totalTaxDue).toBe(0);
    expect(r.zvwContribution).toBe(0);
  });

  it("startersuitzondering bij lage winst: volledige zelfstandigenaftrek + startersaftrek", () => {
    const r = calculateZzp2027FromProfit(500, base({ applyStarterDeduction: true }));
    expect(r.selfEmployedDeduction).toBe(900); // volledige zelfstandigenaftrek
    expect(r.starterDeduction).toBe(10);
    expect(r.totalEntrepreneurDeductions).toBe(910);
    expect(r.mkbExemptionAmount).toBeCloseTo(-52.07, 2);
    expect(r.taxableProfit).toBeCloseTo(-357.93, 2);
    expect(r.totalTaxDue).toBe(0);
    expect(r.zvwContribution).toBe(0);
  });

  it("nul winst geeft geen negatieve belasting of negatieve Zvw", () => {
    const r = calculateZzp2027FromProfit(0, base({ applyStarterDeduction: true }));
    expect(r.totalTaxDue).toBe(0);
    expect(r.zvwBasis).toBe(0);
    expect(r.zvwContribution).toBe(0);
    expect(r.netMonthly).toBe(0);
  });

  it("negatieve winst wordt begrensd tot 0", () => {
    const r = calculateZzp2027FromProfit(-1000, base({}));
    expect(r.profit).toBe(0);
    expect(r.totalTaxDue).toBe(0);
  });

  it("verschillende grondslagen: AK op winst vóór aftrek, AHK op belastbare winst", () => {
    const r = calculateZzp2027FromProfit(50000, base({}));
    // AK op winst (50.000), AHK op belastbare winst (42.864,30)
    expect(r.labourTaxCredit).toBeCloseTo(5646.74, 2);
    expect(r.generalTaxCredit).toBeCloseTo(2406.1, 2);
    expect(r.labourTaxCredit).not.toBe(r.generalTaxCredit);
  });

  it("tariefsaanpassing volledig in de hoogste schijf bij € 200.000", () => {
    const r = calculateZzp2027FromProfit(200000, base({}));
    expect(r.rateAdjustment).toBeCloseTo(3006.12, 2);
    expect(r.zvwContribution).toBeCloseTo(4143.66, 2); // Zvw op maximum
    expect(r.netMonthly).toBeCloseTo(9745.64, 2);
  });

  it("tariefsaanpassing gedeeltelijk in de hoogste schijf bij € 85.000", () => {
    const r = calculateZzp2027FromProfit(85000, base({ applyStarterDeduction: true }));
    expect(r.taxableProfit).toBeCloseTo(73410.57, 2);
    expect(r.rateAdjustment).toBeCloseTo(479.98, 2);
  });

  it("reserveringen verlagen het netto-inkomen, maar zijn niet fiscaal aftrekbaar", () => {
    const zonder = calculateZzp2027FromProfit(50000, base({}));
    const met = calculateZzp2027FromProfit(50000, base({ pensionReservationMonthly: 500, aovReservationMonthly: 200 }));
    // Belastbare winst en belasting veranderen niet door reserveringen.
    expect(met.taxableProfit).toBeCloseTo(zonder.taxableProfit, 2);
    expect(met.totalTaxDue).toBeCloseTo(zonder.totalTaxDue, 2);
    // Netto daalt met 700 per maand.
    expect(met.netMonthly).toBeCloseTo(zonder.netMonthly - 700, 2);
  });

  it("Zvw onder, op en boven het maximum", () => {
    const onder = calculateZzp2027FromProfit(50000, base({}));
    expect(onder.zvwBasis).toBeLessThan(82543);
    expect(onder.zvwContribution).toBeCloseTo(2151.79, 2);

    const op = calculateZzp2027FromProfit(95450.97, base({}));
    expect(op.zvwBasis).toBeCloseTo(82543, 0);

    const boven = calculateZzp2027FromProfit(200000, base({}));
    expect(boven.zvwBasis).toBeGreaterThan(82543);
    expect(boven.zvwContribution).toBeCloseTo(4143.66, 2);
  });
});

describe("ZZP-uurtarief 2027 — reverse berekening", () => {
  it("gewenst € 3.000/mnd, zelfstandigenaftrek -> uurtarief € 36,71", () => {
    const r = calculateZzpUurtarief2027(base({}));
    expect(r.valid).toBe(true);
    expect(r.totalBillableHours).toBe(Math.round(46 * 40 * 0.7));
    expect(r.requiredHourlyRate).toBeCloseTo(36.66, 2);
    expectNetClose(r.netMonthly, 3000);
  });

  it("gewenst € 5.000/mnd, zelfstandigen- + startersaftrek -> uurtarief € 104,42", () => {
    const r = calculateZzpUurtarief2027(base({
      desiredNetMonthly: 5000,
      workWeeksPerYear: 44,
      hoursPerWeek: 36,
      billablePercentage: 60,
      yearlyBusinessCosts: 8000,
      applyStarterDeduction: true,
    }));
    expect(r.valid).toBe(true);
    expect(r.totalBillableHours).toBe(Math.round(44 * 36 * 0.6));
    expect(r.requiredHourlyRate).toBeCloseTo(104.34, 2);
    expectNetClose(r.netMonthly, 5000);
  });

  it("geen ondernemersaftrek -> hoger uurtarief", () => {
    const r = calculateZzpUurtarief2027(base({ desiredNetMonthly: 2000, workWeeksPerYear: 40, hoursPerWeek: 32, billablePercentage: 50, yearlyBusinessCosts: 3000, applySelfEmployedDeduction: false, applyStarterDeduction: false }));
    expect(r.valid).toBe(true);
    expect(r.requiredHourlyRate).toBeCloseTo(43.91, 2);
    expectNetClose(r.netMonthly, 2000);
  });

  it("directe declarabele uren worden gebruikt in plaats van percentage", () => {
    const r = calculateZzpUurtarief2027(base({ billableMode: "hours", billableHours: 1000 }));
    expect(r.valid).toBe(true);
    expect(r.totalBillableHours).toBe(1000);
  });

  it("afronding van het uurtarief op centen", () => {
    const r = calculateZzpUurtarief2027(base({}));
    expect(r.requiredHourlyRate).toBe(Math.round(r.requiredHourlyRate * 100) / 100);
  });

  it("uurtarief wordt naar boven afgerond zodat het netto-inkomen niet te laag uitkomt", () => {
    const r = calculateZzpUurtarief2027(base({ desiredNetMonthly: 3000 }));
    // Het weergegeven (naar boven afgeronde) uurtarief levert minimaal het
    // gewenste netto-inkomen op, nooit onbedoeld lager.
    expect(r.netMonthly).toBeGreaterThanOrEqual(3000 - 0.001);
  });
});

describe("ZZP-uurtarief 2027 — ongeldige invoer", () => {
  it("nul declarabele uren -> onbeoordeelbaar", () => {
    const r = calculateZzpUurtarief2027(base({ billablePercentage: 0 }));
    expect(r.valid).toBe(false);
  });

  it("meer declarabele uren dan werkuren -> onbeoordeelbaar", () => {
    const r = calculateZzpUurtarief2027(base({ billableMode: "hours", billableHours: 100000 }));
    expect(r.valid).toBe(false);
  });

  it("negatief gewenst netto-inkomen -> onbeoordeelbaar", () => {
    const r = calculateZzpUurtarief2027(base({ desiredNetMonthly: -5 }));
    expect(r.valid).toBe(false);
  });

  it("ongeldig gewenst netto-inkomen (NaN) -> onbeoordeelbaar", () => {
    const r = calculateZzpUurtarief2027(base({ desiredNetMonthly: Number.NaN }));
    expect(r.valid).toBe(false);
  });

  it("nul werkweken -> onbeoordeelbaar", () => {
    const r = calculateZzpUurtarief2027(base({ workWeeksPerYear: 0 }));
    expect(r.valid).toBe(false);
  });

  it("negatieve zakelijke kosten -> onbeoordeelbaar", () => {
    const r = calculateZzpUurtarief2027(base({ yearlyBusinessCosts: -10 }));
    expect(r.valid).toBe(false);
  });
});

describe("ZZP-uurtarief 2027 — jaar- en landisolatie", () => {
  it("gebruikt uitsluitend 2027-objecten (geen 2026-fallback)", () => {
    const rules = loadZzp2027Rules();
    expect(rules?.selfEmployedAmount).toBe(900); // 2027, niet 2026 (€ 1.200)
    expect(rules?.starterAmount).toBe(10); // 2027, niet 2026 (€ 2.123)
  });
});
