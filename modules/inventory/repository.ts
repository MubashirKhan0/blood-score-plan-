import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import type { InventoryUnit } from "./inventory";

export async function fetchInventoryUnits(limit = 100): Promise<{ units: InventoryUnit[]; error: string | null }> {
  const supabase = createSupabaseBrowserClient();
  const { data, error } = await supabase
    .from("blood_units")
    .select("id,blood_group,component,units,expires_at,screened,released,quarantined")
    .limit(limit);

  if (error) return { units: [], error: "Live inventory could not be loaded." };
  return { units: (data ?? []) as InventoryUnit[], error: null };
}
