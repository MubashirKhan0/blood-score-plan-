const entries=[
 ["09:42","Recommendation prepared","Analyzed"],
 ["09:39","Request validated","Validated"],
 ["09:38","Request submitted","Submitted"],
];
export default function TimelinePage(){
 return <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors">Donors</a><a href="/dashboard/admin/analytics">Analytics</a><a className="active" href="/dashboard/admin/timeline">Timeline</a></aside><section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Request BS-2026-1048</span><h1>Request timeline</h1></div></div><section className="panel">{entries.map(e=><div className="summary-row" key={e[0]}><span>{e[0]} · {e[2]}</span><b>{e[1]}</b></div>)}</section></section></main>;
}
