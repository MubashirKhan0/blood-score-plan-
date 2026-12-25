import { describe, expect, it } from "vitest";

function validOverrideReason(reason:string) {
  return reason.trim().length >= 10;
}

describe("manual override audit", () => {
  it("requires a meaningful reason", () => {
    expect(validOverrideReason("short")).toBe(false);
    expect(validOverrideReason("Verified stock unavailable")).toBe(true);
  });
});
