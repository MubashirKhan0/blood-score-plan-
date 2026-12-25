"use client";

import { useState } from "react";

export default function DonorDashboard() {
 const [available,setAvailable]=useState(true);
 const [message,setMessage]=useState("");
 const [response,setResponse]=useState("Pending");

 function saveAvailability(){
  setMessage(`Prototype availability ${available ? "enabled" : "disabled"}.`);
 }

 return (
  <main className="dashboard"><aside className="sidebar"><b>BloodScore Donor</b><a className="active" href="/dashboard/donor">Dashboard</a><a href="#">Profile</a><a href="#">Availability</a><a href="#">Incoming requests</a><a href="#">Donation history</a></aside>
  <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Donor portal</span><h1>Donor availability</h1></div><span className={`badge ${available?"green":"red"}`}>{available?"Available":"Unavailable"}</span></div>
  <section className="panel"><h2>Availability management</h2><label style={{display:"flex",gap:10,alignItems:"center"}}><input type="checkbox" checked={available} onChange={(e)=>setAvailable(e.target.checked)} /> I am available to receive eligible emergency requests</label><div style={{marginTop:18}}><button className="button button-primary" onClick={saveAvailability}>Save availability</button></div>{message&&<p role="status">{message}</p>}<p style={{color:"#687181",fontSize:13}}>Final eligibility and screening remain with authorized staff.</p></section>
  <section className="panel" style={{marginTop:18}}><h2>Incoming request</h2><p><b>BS-2026-1048 · O+ · Central Hospital</b></p><p style={{color:"#687181"}}>Emergency · 12 km away · response requested by 10:30</p><div style={{display:"flex",gap:8}}><button className="button" onClick={()=>setResponse("Declined")}>Decline</button><button className="button button-primary" onClick={()=>setResponse("Accepted")}>Accept</button></div><p role="status">Response: {response}</p></section></section></main>
 );
}
