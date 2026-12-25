export default function AnalyticsPage() {
  return (
    <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a className="active" href="/dashboard/admin/analytics">Analytics</a></aside>
    <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Reporting</span><h1>Analytics</h1></div><button className="button">Last 30 days</button></div>
    <div className="kpis"><div className="kpi"><span>Requests</span><strong>284</strong></div><div className="kpi"><span>Fulfillment</span><strong>91%</strong></div><div className="kpi"><span>Avg. response</span><strong>38m</strong></div><div className="kpi"><span>Wastage</span><strong>2.4%</strong></div></div>
    <div className="decision-grid"><section className="panel"><h2>Requests by strategy</h2><div className="summary-row"><span>Stock</span><b>44%</b></div><div className="summary-row"><span>Donor</span><b>31%</b></div><div className="summary-row"><span>Hybrid</span><b>25%</b></div></section><section className="panel"><h2>Monthly fulfillment</h2><p style={{color:"#687181",lineHeight:1.7}}>Reporting demo. Production reporting should derive only from verified, authorized records and avoid exposing protected requester or donor data.</p></section></div></section></main>
  );
}
