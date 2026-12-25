"use client";

import { FormEvent, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { bloodRequestSchema } from "@/validations/blood-request";

export default function RequestPage() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const parsed = bloodRequestSchema.safeParse(Object.fromEntries(form.entries()));
    if (!parsed.success) {
      setMessage(parsed.error.issues[0]?.message ?? "Please verify the request.");
      setBusy(false);
      return;
    }
    const supabase = createSupabaseBrowserClient();
    const reference = `BS-${Date.now().toString().slice(-8)}`;
    const { error } = await supabase.from("blood_requests").insert({
      reference,
      patient_reference: parsed.data.patient_reference,
      hospital: parsed.data.hospital,
      blood_group: parsed.data.blood_group,
      component: parsed.data.component,
      units: parsed.data.units,
      priority: parsed.data.priority,
      location: parsed.data.location,
    });
    setBusy(false);
    setMessage(error ? "Request could not be submitted live. Demo request intake remains available." : `Request submitted. Reference ${reference}.`);
  }

  return (
    <main className="page"><div className="page-inner">
      <span className="eyebrow">Secure emergency intake</span><h1 className="page-title">Create blood request</h1>
      <p className="page-subtitle">Provide verified details. This request is not a clinical authorization.</p>
      <form className="form-grid" onSubmit={submit}>
        <section className="panel"><h2>Patient & request details</h2>
          <div className="field-grid">
            <div className="field"><label>Patient reference</label><input name="patient_reference" required /></div>
            <div className="field"><label>Hospital / facility</label><input name="hospital" required /></div>
            <div className="field"><label>Blood group</label><select name="blood_group" required defaultValue=""><option value="" disabled>Select group</option>{"A+,A-,B+,B-,AB+,AB-,O+,O-".split(",").map((v)=><option key={v}>{v}</option>)}</select></div>
            <div className="field"><label>Component</label><select name="component" defaultValue="Red cells"><option>Red cells</option><option>Platelets</option><option>Plasma</option><option>Cryoprecipitate</option></select></div>
            <div className="field"><label>Required units</label><input name="units" type="number" min="1" defaultValue="2" /></div>
            <div className="field"><label>Clinical priority</label><select name="priority" defaultValue="Emergency"><option>Routine</option><option>Urgent</option><option>Emergency</option><option>Critical</option></select></div>
          </div>
          <div className="field"><label>Emergency location</label><input name="location" required /></div>
          <div className="field"><label>Additional verified context</label><textarea name="context" /></div>
          <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Submitting..." : "Submit for review"}</button>
          {message && <p role="status">{message}</p>}
        </section>
        <aside className="panel"><h2>Before submission</h2><p style={{color:"#687181",lineHeight:1.6}}>Compatibility and release status must be verified by qualified blood-bank personnel. This form does not independently authorize blood issue or transfusion.</p></aside>
      </form>
    </div></main>
  );
}
