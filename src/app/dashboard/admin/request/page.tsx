 "use client";

import { useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function RequestDecisionPage() {
  const [overrideOpen,setOverrideOpen]=useState(false);
  const [reason,setReason]=useState("");
  const [message,setMessage]=useState("");

  async function recordOverride() {
    if(reason.trim().length<10){setMessage("Override reason must contain at least 10 characters.");return;}
    const supabase=createSupabaseBrowserClient();
    const {error}=await supabase.from("audit_logs").insert({action:"recommendation_override",entity_type:"blood_request",reason:reason.trim(),metadata:{request_reference:"BS-2026-1048"}});
    setMessage(error?"Live audit record could not be saved.":"Override reason recorded in audit log.");
  }

  return (
    <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a className="active" href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
    <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Request BS-2026-1048</span><h1>Live decision screen</h1></div><span className="badge red">Critical</span></div>
    <div className="decision-grid"><section className="panel"><h2>Request analysis</h2><div className="summary-row"><span>Blood / component</span><b>O+ · Red cells</b></div><div className="summary-row"><span>Units</span><b>2</b></div><div className="summary-row"><span>Usable stock</span><b>1</b></div><div className="summary-row"><span>Eligible donors</span><b>3</b></div></section>
    <section className="panel"><h2>Recommendation</h2><div className="recommendation"><b>Hybrid fulfillment</b><p>One compatible, released, screened, non-expired unit plus one eligible, available donor.</p></div><div style={{display:"flex",gap:8,marginTop:18}}><button className="button" onClick={()=>setOverrideOpen(true)}>Override</button><button className="button button-primary">Approve</button></div>
    {overrideOpen && <div className="field" style={{marginTop:18}}><label>Mandatory override reason</label><textarea value={reason} onChange={(e)=>setReason(e.target.value)} /><button className="button button-primary" onClick={recordOverride}>Record override</button></div>}
    {message && <p role="status">{message}</p>}
    </section></div>
    <section className="panel" style={{marginTop:18}}><h2>Timeline</h2><div className="summary-row"><span>09:42</span><b>Recommendation prepared for review</b></div><div className="summary-row"><span>09:39</span><b>Request validated</b></div><div className="summary-row"><span>09:38</span><b>Request submitted</b></div></section></section></main>
  );
}
