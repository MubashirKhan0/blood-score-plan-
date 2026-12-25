"use client";

import { useState } from "react";

const initial=[
 ["Central Blood Bank","Central District","24","Active"],
 ["City Emergency Bank","North District","18","Active"],
 ["Regional Bank","South District","12","Maintenance"],
];
export default function BanksPage(){
 const [banks,setBanks]=useState(initial);
 function addBank(){setBanks(current=>[...current,[`Prototype Bank ${current.length+1}`,"Demo District","0","Active"]]);}
 return <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a className="active" href="/dashboard/admin/banks">Blood banks</a><a href="/dashboard/admin/allocations">Allocations</a></aside><section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Facilities</span><h1>Blood banks</h1></div><button className="button button-primary" onClick={addBank}>Add bank</button></div><section className="table-wrap"><table><thead><tr><th>Bank</th><th>Area</th><th>Units</th><th>Status</th></tr></thead><tbody>{banks.map(r=><tr key={r[0]}>{r.map((c,i)=><td key={c}>{i===3?<span className={`badge ${c==="Active"?"green":"red"}`}>{c}</span>:c}</td>)}</tr>)}</tbody></table></section></section></main>;
}
