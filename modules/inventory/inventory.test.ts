import { describe, expect, it } from "vitest";
import { getAvailableUnits, getInventoryStatus } from "./inventory";

const now = new Date("2026-12-25T00:00:00Z");
const base = {
  id:"1", blood_group:"O-", component:"Red cells", units:2,
  expires_at:"2027-01-01T00:00:00Z", screened:true, released:true, quarantined:false,
};

describe("inventory management", () => {
  it("marks expired units unavailable", () => {
    expect(getInventoryStatus({ ...base, expires_at:"2026-12-24T00:00:00Z" }, now)).toBe("expired");
  });
  it("marks unreleased, unscreened and quarantined units unavailable", () => {
    expect(getInventoryStatus({ ...base, released:false }, now)).toBe("unreleased");
    expect(getInventoryStatus({ ...base, screened:false }, now)).toBe("unscreened");
    expect(getInventoryStatus({ ...base, quarantined:true }, now)).toBe("quarantined");
  });
  it("orders available units FEFO", () => {
    const units = [
      { ...base, id:"later", expires_at:"2027-02-01T00:00:00Z" },
      { ...base, id:"earlier", expires_at:"2027-01-05T00:00:00Z" },
    ];
    expect(getAvailableUnits(units, now).map((unit) => unit.id)).toEqual(["earlier","later"]);
  });
});
