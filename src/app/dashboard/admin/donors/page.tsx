const donors = [["Mariam Khan","O-","96","Available","Verified"],["Ahmed Ali","A+","91","Available","Verified"],["Sara Noor","B-","84","Unavailable","Pending"]];
export default function DonorsPage() {
  return (
    <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a href="/dashboard/admin/inventory">Inventory</a><a href="/dashboard/admin/donors" className="active">Donors</a><a href="/dashboard/admin/analytics">Analytics</a></aside>
    <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Donor operations</span><h1>Donor ranking</h1></div><button className="button">Filters</button></div>
    <section className="table-wrap"><table><thead><tr><th>Donor</th><th>Group</th><th>Reliability</th><th>Availability</th><th>Verification</th></tr></thead><tbody>{donors.map(row=><tr key={row[0]}>{row.map((cell,index)=><td key={cell}>{index===2?`${cell}%`:index>2?<span className={`badge ${cell==="Verified"||cell==="Available"?"green":""}`}>{cell}</span>:cell}</td>)}</tr>)}</tbody></table></section></section></main>
  );
}
