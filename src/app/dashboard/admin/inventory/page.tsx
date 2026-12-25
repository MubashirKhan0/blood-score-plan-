"use client";

import { useEffect, useState } from "react";
import { getInventoryStatus, type InventoryUnit } from "@/modules/inventory/inventory";
import { fetchInventoryUnits } from "@/modules/inventory/repository";

const demoUnits: InventoryUnit[] = [
  { id:"demo-2401", blood_group:"O-", component:"Red cells", units:8, expires_at:"2027-01-12T00:00:00Z", screened:true, released:true, quarantined:false },
  { id:"demo-2408", blood_group:"A+", component:"Red cells", units:14, expires_at:"2027-01-18T00:00:00Z", screened:true, released:true, quarantined:false },
  { id:"demo-2412", blood_group:"B-", component:"Red cells", units:3, expires_at:"2027-01-05T00:00:00Z", screened:true, released:true, quarantined:true },
];

export default function InventoryPage() {
  const [units, setUnits] = useState<InventoryUnit[]>(demoUnits);
  const [source, setSource] = useState("Demo inventory");
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const clockTimer = window.setTimeout(() => setNow(new Date()), 0);
    fetchInventoryUnits()
      .then(({ units: liveUnits, error }) => {
        if (!error && liveUnits.length) {
          setUnits(liveUnits);
          setSource("Live Supabase inventory");
        }
      });
    return () => window.clearTimeout(clockTimer);
  }, []);

  const statusFor = (unit: InventoryUnit) =>
    getInventoryStatus(unit, now ?? new Date("1970-01-01T00:00:00Z"));

  return (
    <main className="dashboard">
      <aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory" className="active">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span className="eyebrow">Inventory · {source}</span><h1>Blood units</h1></div><button className="button button-primary">Add unit</button></div>
        <div className="kpis"><div className="kpi"><span>Visible units</span><strong>{units.length}</strong></div><div className="kpi"><span>Available</span><strong>{units.filter((unit) => statusFor(unit) === "available").length}</strong></div><div className="kpi"><span>Quarantine</span><strong>{units.filter((unit) => unit.quarantined).length}</strong></div><div className="kpi"><span>Source</span><strong style={{fontSize:18}}>{source}</strong></div></div>
        <section className="table-wrap"><table><thead><tr><th>Unit</th><th>Group</th><th>Component</th><th>Units</th><th>Expires</th><th>Status</th></tr></thead><tbody>{units.map((unit)=><tr key={unit.id}><td>{unit.id}</td><td>{unit.blood_group}</td><td>{unit.component}</td><td>{unit.units}</td><td>{unit.expires_at.slice(0,10)}</td><td><span className={`badge ${statusFor(unit)==="available"?"green":"red"}`}>{statusFor(unit)}</span></td></tr>)}</tbody></table></section>
      </section>
    </main>
  );
}
