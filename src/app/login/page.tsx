"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState("admin");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(role === "admin" ? "/dashboard/admin" : role === "donor" ? "/dashboard/donor" : "/dashboard/requester");
  }

  return (
    <main className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <span className="eyebrow">Prototype access</span>
        <h1 className="page-title" style={{ fontSize:38 }}>Sign in to BloodScore</h1>
        <div className="role-grid">
          {["requester","donor","admin"].map((item)=><label key={item}><input type="radio" name="role" checked={role===item} onChange={()=>setRole(item)} /> {item}</label>)}
        </div>
        <div className="field"><label>Email</label><input type="email" defaultValue={`${role}@bloodscore.demo`} required /></div>
        <div className="field"><label>Password</label><input type="password" defaultValue="prototype" required /></div>
        <button className="button button-primary" type="submit" style={{ width:"100%" }}>Enter demo workspace</button>
        <p style={{ fontSize:12, color:"#687181", marginTop:18 }}>Dummy prototype: no live authentication or database write.</p>
      </form>
    </main>
  );
}
