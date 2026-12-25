import { z } from "zod";

export const bloodRequestSchema = z.object({
  patient_reference: z.string().trim().min(3).max(80),
  hospital: z.string().trim().min(3).max(120),
  blood_group: z.enum(["A+","A-","B+","B-","AB+","AB-","O+","O-"]),
  component: z.enum(["Red cells","Platelets","Plasma","Cryoprecipitate"]),
  units: z.coerce.number().int().min(1).max(100),
  priority: z.enum(["Routine","Urgent","Emergency","Critical"]),
  location: z.string().trim().min(3).max(240),
  context: z.string().trim().max(1000).optional(),
});

export type BloodRequestInput = z.infer<typeof bloodRequestSchema>;
