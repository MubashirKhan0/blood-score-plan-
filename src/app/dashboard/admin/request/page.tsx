export default function RequestDecisionPage() {
  return (
    <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a className="active" href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
    <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Request BS-2026-1048</span><h1>Live decision screen</h1></div><span className="badge red">Critical</span></div>
    <div className="decision-grid"><section className="panel"><h2>Request analysis</h2><div className="summary-row"><span>Blood / component</span><b>O+ · Red cells</b></div><div className="summary-row"><span>Units</span><b>2</b></div><div className="summary-row"><span>Usable stock</span><b>1</b></div><div className="summary-row"><span>Eligible donors</span><b>3</b></div></section>
    <section className="panel"><h2>Recommendation</h2><div className="recommendation"><b>Hybrid fulfillment</b><p>One compatible, released, screened, non-expired unit plus one eligible, available donor.</p></div><div style={{display:"flex",gap:8,marginTop:18}}><button className="button">Override</button><button className="button button-primary">Approve</button></div></section></div>
    <section className="panel" style={{marginTop:18}}><h2>Timeline</h2><div className="summary-row"><span>09:42</span><b>Recommendation prepared for review</b></div><div className="summary-row"><span>09:39</span><b>Request validated</b></div><div className="summary-row"><span>09:38</span><b>Request submitted</b></div></section></section></main>
  );
}
