export type InventoryUnit = {
  id: string;
  blood_group: string;
  component: string;
  units: number;
  expires_at: string;
  screened: boolean;
  released: boolean;
  quarantined: boolean;
};

export type InventoryStatus = "available" | "expired" | "unreleased" | "unscreened" | "quarantined";

export function getInventoryStatus(unit: InventoryUnit, now: Date = new Date()): InventoryStatus {
  if (unit.quarantined) return "quarantined";
  if (new Date(unit.expires_at).getTime() <= now.getTime()) return "expired";
  if (!unit.released) return "unreleased";
  if (!unit.screened) return "unscreened";
  return "available";
}

export function getAvailableUnits(units: InventoryUnit[], now = new Date()) {
  return units
    .filter((unit) => getInventoryStatus(unit, now) === "available")
    .sort((a, b) => new Date(a.expires_at).getTime() - new Date(b.expires_at).getTime());
}
