"use client";

import { useMemo, useState } from "react";
import { getInventoryStatus, type InventoryUnit } from "@/modules/inventory/inventory";

const initialUnits: InventoryUnit[] = [
  { id:"BL-2401", blood_group:"O-", component:"Red cells", units:8, expires_at:"2027-01-12T00:00:00Z", screened:true, released:true, quarantined:false },
  { id:"BL-2408", blood_group:"A+", component:"Red cells", units:14, expires_at:"2027-01-18T00:00:00Z", screened:true, released:true, quarantined:false },
  { id:"BL-2412", blood_group:"B-", component:"Red cells", units:3, expires_at:"2027-01-05T00:00:00Z", screened:true, released:true, quarantined:true },
];

export default function InventoryPage() {
  const [units,setUnits]=useState(initialUnits);
  const [message,setMessage]=useState("");
  const now=useMemo(()=>new Date("2026-12-25T00:00:00Z"),[]);

  function addUnit(){
    setUnits(current=>[...current,{id:`BL-${2500+current.length}`,blood_group:"O+",component:"Red cells",units:1,expires_at:"2027-02-01T00:00:00Z",screened:true,released:true,quarantined:false}]);
    setMessage("Prototype unit added.");
  }

  function toggleQuarantine(id:string){
    setUnits(current=>current.map(unit=>unit.id===id?{...unit,quarantined:!unit.quarantined}:unit));
  }

  return (
    <main className="dashboard">
      <aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory" className="active">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span className="eyebrow">Inventory · Prototype</span><h1>Blood units</h1></div><button className="button button-primary" onClick={addUnit}>Add unit</button></div>
        {message&&<p role="status">{message}</p>}
        <div className="kpis"><div className="kpi"><span>Visible units</span><strong>{units.length}</strong></div><div className="kpi"><span>Available</span><strong>{units.filter(unit=>getInventoryStatus(unit,now)==="available").length}</strong></div><div className="kpi"><span>Quarantine</span><strong>{units.filter(unit=>unit.quarantined).length}</strong></div></div>
        <section className="table-wrap"><table><thead><tr><th>Unit</th><th>Group</th><th>Component</th><th>Units</th><th>Expires</th><th>Status</th><th></th></tr></thead><tbody>{units.map(unit=><tr key={unit.id}><td>{unit.id}</td><td>{unit.blood_group}</td><td>{unit.component}</td><td>{unit.units}</td><td>{unit.expires_at.slice(0,10)}</td><td><span className={`badge ${getInventoryStatus(unit,now)==="available"?"green":"red"}`}>{getInventoryStatus(unit,now)}</span></td><td><button className="button" onClick={()=>toggleQuarantine(unit.id)}>{unit.quarantined?"Release":"Quarantine"}</button></td></tr>)}</tbody></table></section>
      </section>
    </main>
  );
}
