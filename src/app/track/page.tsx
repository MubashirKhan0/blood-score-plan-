"use client";

import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type TrackedRequest = { reference:string; status:string; blood_group:string; units:number };

export default function TrackPage() {
  const [reference,setReference]=useState("BS-2026-1048");
  const [request,setRequest]=useState<TrackedRequest|null>(null);
  const [message,setMessage]=useState("");

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const supabase=createSupabaseBrowserClient();
    const {data,error}=await supabase.from("blood_requests").select("reference,status,blood_group,units").eq("reference",reference).maybeSingle();
    if(error || !data){setRequest(null);setMessage(error?"Live tracking unavailable.":"No live request found for this reference.");return;}
    setRequest(data as TrackedRequest);setMessage("");
  }

  return (
    <main className="page"><div className="page-inner">
      <span className="eyebrow">Public request tracking</span><h1 className="page-title">Track your request</h1>
      <form className="panel" onSubmit={submit} style={{marginBottom:24}}><div className="field" style={{maxWidth:560}}><label>Request reference</label><div style={{display:"flex",gap:8}}><input value={reference} onChange={(e)=>setReference(e.target.value)} /><button className="button button-primary">Track</button></div></div></form>
      {message && <section className="panel">{message}</section>}
      {request && <section className="panel"><h2>{request.reference}</h2><p>{request.blood_group} · {request.units} units</p><span className="badge red">{request.status}</span></section>}
    </div></main>
  );
}
