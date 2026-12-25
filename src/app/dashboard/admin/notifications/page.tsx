"use client";

import { useState } from "react";

const initial=[
 ["Emergency request assigned","BS-1048 · assigned to Central team","In app","Unread"],
 ["Donor response received","Mariam Khan accepted","In app","Unread"],
 ["Inventory expiry warning","O- unit BL-2401 expires soon","Email","Read"],
];
export default function NotificationsPage(){
 const [notifications,setNotifications]=useState(initial);
 function sendNotification(){setNotifications(current=>[[ "Prototype notification","Demo notification sent","In app","Unread"],...current]);}
 return <main className="dashboard"><aside className="sidebar"><b>BloodScore Admin</b><a href="/dashboard/admin">Dashboard</a><a href="/dashboard/admin/request">Requests</a><a className="active" href="/dashboard/admin/notifications">Notifications</a><a href="/dashboard/admin/audit">Audit logs</a></aside><section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Communication</span><h1>Notifications</h1></div><button className="button" onClick={sendNotification}>Send notification</button></div><section className="table-wrap"><table><thead><tr><th>Title</th><th>Detail</th><th>Channel</th><th>State</th></tr></thead><tbody>{notifications.map(r=><tr key={r[0]}>{r.map((c,i)=><td key={c}>{i===3?<span className={`badge ${c==="Unread"?"red":"green"}`}>{c}</span>:c}</td>)}</tr>)}</tbody></table></section></section></main>;
}
