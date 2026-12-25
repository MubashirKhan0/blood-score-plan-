export default function DonorDashboard() {
  return (
    <main className="dashboard">
      <aside className="sidebar"><b>BloodScore Donor</b><a className="active" href="/dashboard/donor">Dashboard</a><a href="#">Profile</a><a href="#">Availability</a><a href="#">Incoming requests</a><a href="#">Donation history</a></aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span className="eyebrow">Donor portal</span><h1>Good morning</h1></div><span className="badge green">Available</span></div>
        <div className="kpis"><div className="kpi"><span>Blood group</span><strong>O+</strong></div><div className="kpi"><span>Reliability</span><strong>96%</strong></div><div className="kpi"><span>Donations</span><strong>8</strong></div><div className="kpi"><span>Pending</span><strong>1</strong></div></div>
        <section className="panel">
          <h2>Incoming request</h2>
          <div className="decision-grid">
            <div><p><b>O+ whole blood request</b></p><p style={{color:"#687181"}}>Emergency · 12 km away · response requested by 10:30</p></div>
            <div style={{display:"flex",gap:8,alignItems:"center",justifyContent:"flex-end"}}><button className="button">Decline</button><button className="button button-primary">Accept</button></div>
          </div>
        </section>
      </section>
    </main>
  );
}
