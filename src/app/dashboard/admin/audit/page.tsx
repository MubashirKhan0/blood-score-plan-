const logs=[
 ["09:42","Recommendation override","Admin · Mariam","Verified stock unavailable"],
 ["09:39","Request validation","Staff · Central","Details verified"],
 ["09:38","Request submitted","Requester · P-1048","Emergency request"],
];
export default function AuditPage(){
 return <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/notifications">Notifications</a><a className="active" href="/dashboard/admin/audit">Audit logs</a></aside><section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Accountability</span><h1>Audit logs</h1></div></div><section className="table-wrap"><table><thead><tr><th>Time</th><th>Action</th><th>Actor</th><th>Reason/context</th></tr></thead><tbody>{logs.map(r=><tr key={r[0]+r[1]}>{r.map(c=><td key={c}>{c}</td>)}</tr>)}</tbody></table></section></section></main>;
}
