"use client";

import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    setMessage(error ? "Authentication failed. Check credentials and project configuration." : "Authenticated. Opening available role workspace...");
  }

  return (
    <main className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <span className="eyebrow">Authorized access</span>
        <h1 className="page-title" style={{ fontSize:38 }}>Sign in to BloodScore</h1>
        <div className="field"><label>Email</label><input type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
        <div className="field"><label>Password</label><input type="password" required value={password} onChange={(e)=>setPassword(e.target.value)} /></div>
        <button className="button button-primary" type="submit" disabled={busy} style={{ width:"100%" }}>{busy ? "Signing in..." : "Continue"}</button>
        {message && <p role="status" style={{fontSize:13,lineHeight:1.5}}>{message}</p>}
      </form>
    </main>
  );
}
