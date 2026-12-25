"use client";

import { useState } from "react";

const initial=[
 ["BS-1048","O- Unit BL-2401","Reserved","Stock"],
 ["BS-1048","Donor: Mariam Khan","Assigned","Donor"],
 ["BS-1047","A+ Unit BL-2408","Released","Stock"],
];
export default function AllocationsPage(){
 const [allocations,setAllocations]=useState(initial);
 function addAllocation(){setAllocations(current=>[...current,[`BS-${1050+current.length}`,"Prototype Resource","Reserved","Hybrid"]]);}
 return <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/banks">Blood banks</a><a className="active" href="/dashboard/admin/allocations">Allocations</a></aside><section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Fulfillment</span><h1>Allocations</h1></div><button className="button button-primary" onClick={addAllocation}>Add allocation</button></div><section className="table-wrap"><table><thead><tr><th>Request</th><th>Resource</th><th>Status</th><th>Type</th></tr></thead><tbody>{allocations.map(r=><tr key={r[0]+r[1]}>{r.map((c,i)=><td key={c}>{i===2?<span className="badge green">{c}</span>:c}</td>)}</tr>)}</tbody></table></section></section></main>;
}
