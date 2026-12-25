"use client";

import { useState } from "react";

export default function DonorDashboard() {
 const [available,setAvailable]=useState(true);
 const [message,setMessage]=useState("");

 function saveAvailability(){
  setMessage(`Prototype availability ${available ? "enabled" : "disabled"}.`);
 }

 return (
  <main className="dashboard"><aside className="sidebar"><b>BloodScore Donor</b><a className="active" href="/dashboard/donor">Dashboard</a><a href="#">Profile</a><a href="#">Availability</a><a href="#">Incoming requests</a><a href="#">Donation history</a></aside>
  <section className="dashboard-main"><div className="dashboard-top"><div><span className="eyebrow">Donor portal</span><h1>Donor availability</h1></div><span className={`badge ${available?"green":"red"}`}>{available?"Available":"Unavailable"}</span></div>
  <section className="panel"><h2>Availability management</h2><label style={{display:"flex",gap:10,alignItems:"center"}}><input type="checkbox" checked={available} onChange={(e)=>setAvailable(e.target.checked)} /> I am available to receive eligible emergency requests</label><div style={{marginTop:18}}><button className="button button-primary" onClick={saveAvailability}>Save availability</button></div>{message&&<p role="status">{message}</p>}<p style={{color:"#687181",fontSize:13}}>Final eligibility and screening remain with authorized staff.</p></section></section></main>
 );
}
