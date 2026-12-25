"use client";

import { FormEvent, useState } from "react";

const records: Record<string,{blood:string;units:number;status:string;updated:string}>={
 "BS-2026-1048":{blood:"O+",units:2,status:"In review",updated:"Today 09:42"},
 "BS-2026-1047":{blood:"A-",units:4,status:"Analyzed",updated:"Yesterday 18:10"},
};

export default function TrackPage(){
 const [reference,setReference]=useState("BS-2026-1048");
 const [result,setResult]=useState(records["BS-2026-1048"]);
 function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();setResult(records[reference] ?? {blood:"—",units:0,status:"Not found",updated:"—"});}
 return (
  <main className="page"><div className="page-inner">
   <span className="eyebrow">Public request tracking</span><h1 className="page-title">Track your request</h1>
   <form className="panel" onSubmit={submit} style={{marginBottom:24}}><div className="field" style={{maxWidth:560}}><label>Request reference</label><div style={{display:"flex",gap:8}}><input value={reference} onChange={(e)=>setReference(e.target.value)} /><button className="button button-primary">Track</button></div></div></form>
   <section className="panel"><div style={{display:"flex",justifyContent:"space-between"}}><div><h2>{reference}</h2><p style={{color:"#687181"}}>{result.blood} · {result.units} units</p></div><span className="badge red">{result.status}</span></div>
    <div className="status-track"><div className="status-step done"><i>✓</i>Submitted</div><div className="status-step done"><i>✓</i>Validated</div><div className="status-step active"><i>3</i>Analyzed</div><div className="status-step"><i>4</i>Assigned</div><div className="status-step"><i>5</i>Fulfilled</div></div>
    <div className="summary-row"><span>Latest update</span><b>{result.status}</b></div><div className="summary-row"><span>Last refreshed</span><b>{result.updated}</b></div>
   </section>
  </div></main>
 );
}
