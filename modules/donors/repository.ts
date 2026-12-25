import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export type DonorRecord = { id:string;blood_group:string;available:boolean;verified:boolean;eligible:boolean;reliability:number };

export async function fetchDonors(limit=100) {
 const supabase=createSupabaseBrowserClient();
 const {data,error}=await supabase.from("donors").select("id,blood_group,available,verified,eligible,reliability").limit(limit);
 if(error)return {donors:[] as DonorRecord[],error:"Live donors could not be loaded."};
 return {donors:(data??[]) as DonorRecord[],error:null};
}
