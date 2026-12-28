import { it, expect } from "vitest";
import { compare } from "../../src/lib/scenarios";

it("compares annuities including interest-free loans", () => {
  expect(compare("mortgage",[250000,3.5,4])[2]).toBeCloseTo(70.93);
  expect(compare("mortgage",[360000,0,0])).toEqual([1000,1000,0]);
});
it("reserves costs before bidding", () => {
  expect(compare("car",[24000,3200,800])).toEqual([20000,4000]);
});
it("rounds mixed rates separately to cents", () => {
  expect(compare("vat",[200,100])).toEqual([42,9,351]);
  expect(compare("vat",[0.5,0.5])).toEqual([0.11,0.05,1.16]);
});
it("retains the sign of a monthly shortfall", () => {
  expect(compare("benefits",[155,180,8])).toEqual([-25,-200]);
});
