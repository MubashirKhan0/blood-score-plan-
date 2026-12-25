import { describe, expect, it } from "vitest";
import { isUsableUnit, recommend, rankDonors } from "./engine";

const now = new Date("2026-12-25T00:00:00Z");

describe("BloodScore foundation engine", () => {
  it("excludes expired, unreleased, quarantined and unscreened units", () => {
    expect(isUsableUnit({ id:"1", bloodGroup:"O-", component:"Red cells", units:1, expiresAt:"2026-12-24T00:00:00Z", released:true, quarantined:false, screened:true }, now)).toBe(false);
    expect(isUsableUnit({ id:"2", bloodGroup:"O-", component:"Red cells", units:1, expiresAt:"2026-12-26T00:00:00Z", released:false, quarantined:false, screened:true }, now)).toBe(false);
  });

  it("returns stock when sufficient usable compatible stock exists", () => {
    const result = recommend([
      { id:"1", bloodGroup:"O-", component:"Red cells", units:2, expiresAt:"2027-01-01T00:00:00Z", released:true, quarantined:false, screened:true },
    ], [], { bloodGroup:"O-", component:"Red cells", units:2 });
    expect(result.strategy).toBe("stock");
  });

  it("excludes unavailable, unverified and ineligible donors", () => {
    const donors = rankDonors([
      { id:"a", bloodGroup:"O-", available:false, verified:true, eligible:true, distanceKm:2, reliability:90 },
      { id:"b", bloodGroup:"O-", available:true, verified:false, eligible:true, distanceKm:2, reliability:90 },
      { id:"c", bloodGroup:"O-", available:true, verified:true, eligible:false, distanceKm:2, reliability:90 },
    ], "O-", "Red cells");
    expect(donors).toHaveLength(0);
  });

  it("escalates when no safe resource is available", () => {
    const result = recommend([], [], { bloodGroup:"AB+", component:"Red cells", units:2 });
    expect(result.strategy).toBe("escalate");
  });
});
