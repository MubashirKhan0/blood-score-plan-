export default function RequestPage() {
  return (
    <main className="page">
      <div className="page-inner">
        <span className="eyebrow">Secure emergency intake</span>
        <h1 className="page-title">Create blood request</h1>
        <p className="page-subtitle">Provide verified details. This request is not a clinical authorization.</p>
        <form className="form-grid">
          <section className="panel">
            <h2>Patient & request details</h2>
            <div className="field-grid">
              <div className="field"><label>Patient reference</label><input required placeholder="Hospital record reference" /></div>
              <div className="field"><label>Hospital / facility</label><input required placeholder="Facility name" /></div>
              <div className="field"><label>Blood group</label><select required defaultValue=""><option value="" disabled>Select group</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option></select></div>
              <div className="field"><label>Component</label><select defaultValue="Red cells"><option>Red cells</option><option>Platelets</option><option>Plasma</option><option>Cryoprecipitate</option></select></div>
              <div className="field"><label>Required units</label><input required type="number" min="1" defaultValue="2" /></div>
              <div className="field"><label>Clinical priority</label><select defaultValue="Emergency"><option>Routine</option><option>Urgent</option><option>Emergency</option><option>Critical</option></select></div>
            </div>
            <div className="field"><label>Emergency location</label><input required placeholder="Address or facility location" /></div>
            <div className="field"><label>Additional verified context</label><textarea placeholder="Relevant verified clinical/contextual notes" /></div>
            <button className="button button-primary" type="submit">Submit for review</button>
          </section>
          <aside className="panel">
            <h2>Before submission</h2>
            <div className="summary-row"><span>Request</span><b>Emergency</b></div>
            <div className="summary-row"><span>Clinical judgment</span><b>Required</b></div>
            <div className="summary-row"><span>Final approval</span><b>Authorized staff</b></div>
            <p style={{ color:"#687181", fontSize:13, lineHeight:1.6 }}>Compatibility and release status must be verified by qualified blood-bank personnel. This form does not independently authorize blood issue or transfusion.</p>
          </aside>
        </form>
      </div>
    </main>
  );
}
