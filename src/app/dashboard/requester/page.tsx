export default function RequesterDashboard() {
  return (
    <main className="dashboard">
      <aside className="sidebar"><b>BloodScore Requester</b><a className="active" href="/dashboard/requester">Dashboard</a><a href="/request">New request</a><a href="/track">Track requests</a><a href="#">Profile</a></aside>
      <section className="dashboard-main">
        <div className="dashboard-top"><div><span className="eyebrow">Requester portal</span><h1>My requests</h1></div><a className="button button-primary" href="/request">New request</a></div>
        <section className="table-wrap"><table><thead><tr><th>Reference</th><th>Blood</th><th>Units</th><th>Status</th><th>Updated</th></tr></thead><tbody>
          <tr><td>BS-1048</td><td>O+</td><td>2</td><td><span className="badge red">In review</span></td><td>Today</td></tr>
          <tr><td>BS-0981</td><td>O+</td><td>1</td><td><span className="badge green">Fulfilled</span></td><td>18 Nov</td></tr>
        </tbody></table></section>
      </section>
    </main>
  );
}
