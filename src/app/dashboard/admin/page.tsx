const requests = [
  ["BS-1048","O+","2","Emergency","In review","Hybrid"],
  ["BS-1047","A-","4","Urgent","Analyzed","Stock"],
  ["BS-1046","B+","1","Routine","Assigned","Donor"],
];

export default function AdminDashboard() {
  return (
    <main className="dashboard">
      <aside className="sidebar"><b>BloodScore Admin</b><a className="active" href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/request">Live decisions</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/banks">Blood banks</a><a href="/dashboard/admin/allocations">Allocations</a><a href="/dashboard/admin/timeline">Timeline</a><a href="/dashboard/admin/analytics">Analytics</a><a href="/dashboard/admin/notifications">Notifications</a><a href="/dashboard/admin/audit">Audit logs</a></aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span className="eyebrow">Operations</span><h1>Admin dashboard</h1></div><span className="badge green">System online</span></div>
        <div className="kpis">
          <div className="kpi"><span>Open requests</span><strong>12</strong></div>
          <div className="kpi"><span>Available units</span><strong>186</strong></div>
          <div className="kpi"><span>Eligible donors</span><strong>94</strong></div>
          <div className="kpi"><span>Critical</span><strong>3</strong></div>
        </div>
        <section className="panel" style={{ marginBottom:18 }}>
          <h2>Live recommendation</h2>
          <div className="recommendation"><b>Hybrid fulfillment recommended</b><p>1 verified compatible stock unit plus 1 eligible available donor.</p><div className="score"><i style={{ width:"82%" }} /></div><small>Confidence context: 82 · human review required</small></div>
        </section>
        <section className="table-wrap">
          <table><thead><tr><th>Reference</th><th>Group</th><th>Units</th><th>Priority</th><th>Status</th><th>Strategy</th></tr></thead><tbody>
            {requests.map((row) => <tr key={row[0]}>{row.map((cell,index)=><td key={cell}>{index===4?<span className="badge red">{cell}</span>:cell}</td>)}</tr>)}
          </tbody></table>
        </section>
      </section>
    </main>
  );
}
