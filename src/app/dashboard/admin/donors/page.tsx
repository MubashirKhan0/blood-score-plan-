"use client";

import { useEffect,useState } from "react";
import { fetchDonors,type DonorRecord } from "@/modules/donors/repository";

const demo=[{id:"demo-1",blood_group:"O-",available:true,verified:true,eligible:true,reliability:96},{id:"demo-2",blood_group:"A+",available:true,verified:true,eligible:true,reliability:91}];

export default function DonorsPage(){
 const [donors,setDonors]=useState<DonorRecord[]>(demo);
 useEffect(()=>{fetchDonors().then(({donors:errorData,error})=>{if(!error&&errorData.length)setDonors(errorData);});},[]);
 return (
 <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a className="active" href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
 <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Donor operations</span><h1>Donor ranking</h1></div></div>
 <section className="table-wrap"><table><thead><tr><th>ID</th><th>Group</th><th>Reliability</th><th>Availability</th><th>Verification</th><th>Eligibility</th></tr></thead><tbody>{donors.map(d=><tr key={d.id}><td>{d.id}</td><td>{d.blood_group}</td><td>{d.reliability}%</td><td>{d.available?"Available":"Unavailable"}</td><td>{d.verified?"Verified":"Pending"}</td><td>{d.eligible?"Eligible":"Ineligible"}</td></tr>)}</tbody></table></section></section></main>
 );
}
