import { describe, expect, it } from "vitest";
import { buildEmergencyNotification, isSupportedChannel } from "./notifications";

describe("notifications", () => {
  it("supports configured channels", () => {
    expect(isSupportedChannel("in_app")).toBe(true);
    expect(isSupportedChannel("push")).toBe(false);
  });
  it("builds reference-specific emergency notification", () => {
    expect(buildEmergencyNotification("BS-1048","assigned").body).toContain("BS-1048");
  });
});
