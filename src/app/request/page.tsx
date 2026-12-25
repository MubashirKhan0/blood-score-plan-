"use client";

import { FormEvent, useState } from "react";

export default function RequestPage() {
  const [message,setMessage]=useState("");
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    setMessage(`Prototype request submitted. Reference BS-${Math.floor(1000+Math.random()*8999)}.`);
  }
  return (
    <main className="page"><div className="page-inner">
      <span className="eyebrow">Secure emergency intake</span><h1 className="page-title">Create blood request</h1>
      <p className="page-subtitle">Prototype intake. This request is not a clinical authorization.</p>
      <form className="form-grid" onSubmit={submit}>
        <section className="panel"><h2>Patient & request details</h2>
          <div className="field-grid">
            <div className="field"><label>Patient reference</label><input name="patient_reference" required defaultValue="P-1048" /></div>
            <div className="field"><label>Hospital / facility</label><input name="hospital" required defaultValue="Central Hospital" /></div>
            <div className="field"><label>Blood group</label><select name="blood_group" defaultValue="O+">{"A+,A-,B+,B-,AB+,AB-,O+,O-".split(",").map(v=><option key={v}>{v}</option>)}</select></div>
            <div className="field"><label>Component</label><select name="component" defaultValue="Red cells"><option>Red cells</option><option>Platelets</option><option>Plasma</option></select></div>
            <div className="field"><label>Required units</label><input name="units" type="number" min="1" defaultValue="2" /></div>
            <div className="field"><label>Clinical priority</label><select name="priority" defaultValue="Emergency"><option>Routine</option><option>Urgent</option><option>Emergency</option><option>Critical</option></select></div>
          </div>
          <div className="field"><label>Emergency location</label><input name="location" required defaultValue="Central Emergency Department" /></div>
          <div className="field"><label>Additional verified context</label><textarea name="context" defaultValue="Prototype emergency context" /></div>
          <button className="button button-primary" type="submit">Submit prototype request</button>
          {message && <p role="status">{message}</p>}
        </section>
        <aside className="panel"><h2>Before submission</h2><p style={{color:"#687181",lineHeight:1.6}}>Compatibility and release status must be verified by qualified blood-bank personnel. This form does not independently authorize blood issue or transfusion.</p></aside>
      </form>
    </div></main>
  );
}
