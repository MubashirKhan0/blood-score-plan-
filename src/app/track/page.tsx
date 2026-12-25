export default function TrackPage() {
  return (
    <main className="page">
      <div className="page-inner">
        <span className="eyebrow">Public request tracking</span>
        <h1 className="page-title">Track your request</h1>
        <div className="panel" style={{ marginBottom:24 }}>
          <div className="field" style={{ maxWidth:560 }}>
            <label>Request reference</label>
            <div style={{ display:"flex", gap:8 }}><input defaultValue="BS-2026-1048" /><button className="button button-primary">Track</button></div>
          </div>
        </div>
        <section className="panel">
          <div style={{ display:"flex", justifyContent:"space-between", gap:20 }}>
            <div><h2>BS-2026-1048</h2><p style={{ color:"#687181" }}>Emergency request · O+ · 2 units</p></div>
            <span className="badge red">In review</span>
          </div>
          <div className="status-track">
            {["Submitted","Validated","Analyzed","Assigned","Fulfilled"].map((step,index) => (
              <div className={`status-step ${index < 2 ? "done" : index === 2 ? "active" : ""}`} key={step}><i>{index < 2 ? "✓" : index + 1}</i>{step}</div>
            ))}
          </div>
          <div className="summary-row"><span>Latest update</span><b>Recommendation under authorized review</b></div>
          <div className="summary-row"><span>Last refreshed</span><b>Today, 09:42</b></div>
        </section>
      </div>
    </main>
  );
}
