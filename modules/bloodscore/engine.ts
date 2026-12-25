export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

export type InventoryCandidate = {
  id: string;
  bloodGroup: BloodGroup;
  component: string;
  units: number;
  expiresAt: string;
  released: boolean;
  quarantined: boolean;
  screened: boolean;
};

export type DonorCandidate = {
  id: string;
  bloodGroup: BloodGroup;
  available: boolean;
  verified: boolean;
  eligible: boolean;
  distanceKm: number;
  reliability: number;
};

const redCellCompatibility: Record<BloodGroup, BloodGroup[]> = {
  "A+": ["A+", "A-", "O+", "O-"], "A-": ["A-", "O-"],
  "B+": ["B+", "B-", "O+", "O-"], "B-": ["B-", "O-"],
  "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  "AB-": ["A-", "B-", "AB-", "O-"],
  "O+": ["O+", "O-"], "O-": ["O-"],
};

export function isComponentCompatible(donorOrUnit: BloodGroup, recipient: BloodGroup, component: string) {
  if (component === "Red cells") return redCellCompatibility[recipient]?.includes(donorOrUnit) ?? false;
  // Component-specific policies require configured authorization data; fail closed in the foundation engine.
  return false;
}

export function isUsableUnit(unit: InventoryCandidate, now = new Date()) {
  return unit.released && unit.screened && !unit.quarantined &&
    unit.units > 0 && new Date(unit.expiresAt).getTime() > now.getTime();
}

export function rankInventory(units: InventoryCandidate[], recipient: BloodGroup, component: string, now = new Date()) {
  return units
    .filter((unit) => isUsableUnit(unit, now) && unit.component === component && isComponentCompatible(unit.bloodGroup, recipient, component))
    .sort((a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime());
}

export function rankDonors(donors: DonorCandidate[], recipient?: BloodGroup, component = "Red cells") {
  return donors
    .filter((donor) => donor.available && donor.verified && donor.eligible &&
      (!recipient || isComponentCompatible(donor.bloodGroup, recipient, component)))
    .map((donor) => ({
      ...donor,
      score: Math.max(0, Math.min(100, donor.reliability * 0.6 + (100 - Math.min(donor.distanceKm * 2, 100)) * 0.4)),
    }))
    .sort((a, b) => b.score - a.score);
}

export function recommend(units: InventoryCandidate[], donors: DonorCandidate[], request: { bloodGroup: BloodGroup; component: string; units: number }) {
  const stock = rankInventory(units, request.bloodGroup, request.component);
  const stockUnits = stock.reduce((sum, unit) => sum + unit.units, 0);
  const availableDonors = rankDonors(donors, request.bloodGroup, request.component);

  if (stockUnits >= request.units) return { strategy: "stock" as const, stockUnits: request.units, donorCount: 0, explanation: "Sufficient usable inventory is available." };
  if (stockUnits > 0 && availableDonors.length > 0) return { strategy: "hybrid" as const, stockUnits, donorCount: request.units - stockUnits, explanation: "Partial usable inventory and eligible donors are available." };
  if (stockUnits === 0 && availableDonors.length > 0) return { strategy: "donor" as const, stockUnits: 0, donorCount: request.units, explanation: "No usable inventory was selected; eligible donors are available." };
  return { strategy: "escalate" as const, stockUnits, donorCount: 0, explanation: "No safe verified resource combination is available; escalate for authorized clinical review." };
}
