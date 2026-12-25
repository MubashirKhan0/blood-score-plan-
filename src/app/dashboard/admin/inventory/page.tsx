const units = [
  ["BL-2401","O-","Red cells","8","12 Jan","Released"],
  ["BL-2408","A+","Red cells","14","18 Jan","Released"],
  ["BL-2412","B-","Red cells","3","05 Jan","Quarantine"],
];
export default function InventoryPage() {
  return (
    <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory" className="active">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
      <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Inventory</span><h1>Blood units</h1></div><button className="button button-primary">Add unit</button></div>
      <div className="kpis"><div className="kpi"><span>Released units</span><strong>186</strong></div><div className="kpi"><span>Expiring 7 days</span><strong>23</strong></div><div className="kpi"><span>Quarantine</span><strong>4</strong></div><div className="kpi"><span>Banks</span><strong>24</strong></div></div>
      <section className="table-wrap"><table><thead><tr><th>Unit</th><th>Group</th><th>Component</th><th>Units</th><th>Expires</th><th>Status</th></tr></thead><tbody>{units.map(row=><tr key={row[0]}>{row.map((cell,index)=><td key={cell}>{index===5?<span className={`badge ${cell==="Released"?"green":"red"}`}>{cell}</span>:cell}</td>)}</tr>)}</tbody></table></section></section>
    </main>
  );
}
