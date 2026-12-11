import { describe, expect, it } from "vitest";
import { yearlySaving } from "@/lib/landing/savings";

describe("cost-saving matrix", () => {
  it("one 150-photo survey a month saves about 28 days a year", () => {
    const r = yearlySaving(150, 1, 300);
    expect(Math.round(r.days)).toBe(28);
    expect(r.hours).toBeCloseTo(224.2);
    expect(r.days).toBeCloseTo(28.025);
    expect(Math.round(r.money)).toBe(8408);
  });
  it.each([[250, 7006], [400, 11210], [600, 16815]])("calculates the £%i matrix column", (rate, expected) => {
    expect(Math.round(yearlySaving(150, 1, rate).money)).toBe(expected);
  });
  it("scales with surveys per month", () => {
    expect(yearlySaving(150, 20, 300).hours).toBeCloseTo(yearlySaving(150, 1, 300).hours * 20);
  });
  it("never goes negative", () => {
    expect(yearlySaving(0, 5, 300).money).toBe(0);
  });
});
