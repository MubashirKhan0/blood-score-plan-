import { describe, expect, it } from "vitest";
import { bloodRequestSchema } from "../../validations/blood-request";

describe("blood request validation", () => {
  it("accepts a complete valid emergency request", () => {
    const result = bloodRequestSchema.safeParse({
      patient_reference:"Patient-1048", hospital:"Central Hospital", blood_group:"O+",
      component:"Red cells", units:"2", priority:"Emergency", location:"Central Hospital Emergency",
    });
    expect(result.success).toBe(true);
  });
  it("rejects invalid blood group and zero units", () => {
    expect(bloodRequestSchema.safeParse({
      patient_reference:"P-1", hospital:"Central", blood_group:"X", component:"Red cells",
      units:0, priority:"Emergency", location:"Central",
    }).success).toBe(false);
  });
});
