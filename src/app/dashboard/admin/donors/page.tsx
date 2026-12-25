"use client";

import { useState } from "react";

type Donor={id:string;name:string;blood_group:string;available:boolean;verified:boolean;eligible:boolean;reliability:number};
const initial:Donor[]=[
 {id:"D-104",name:"Mariam Khan",blood_group:"O-",available:true,verified:true,eligible:true,reliability:96},
 {id:"D-118",name:"Ahmed Ali",blood_group:"A+",available:true,verified:true,eligible:true,reliability:91},
 {id:"D-122",name:"Sara Noor",blood_group:"B-",available:false,verified:false,eligible:false,reliability:84},
];

export default function DonorsPage(){
 const [donors,setDonors]=useState(initial);
 function toggle(id:string){
  setDonors(current=>current.map(d=>d.id===id?{...d,available:!d.available}:d));
 }
 return (
 <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a className="active" href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
 <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Donor operations</span><h1>Donor ranking</h1></div></div>
 <section className="table-wrap"><table><thead><tr><th>Donor</th><th>Group</th><th>Reliability</th><th>Availability</th><th>Verification</th><th>Eligibility</th><th></th></tr></thead><tbody>{donors.map(d=><tr key={d.id}><td>{d.name}</td><td>{d.blood_group}</td><td>{d.reliability}%</td><td>{d.available?"Available":"Unavailable"}</td><td>{d.verified?"Verified":"Pending"}</td><td>{d.eligible?"Eligible":"Ineligible"}</td><td><button className="button" onClick={()=>toggle(d.id)}>Toggle</button></td></tr>)}</tbody></table></section></section></main>
 );
}
