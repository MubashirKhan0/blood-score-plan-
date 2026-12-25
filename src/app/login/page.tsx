export default function LoginPage() {
  return (
    <main className="login-wrap">
      <form className="login-card">
        <span className="eyebrow">Authorized access</span>
        <h1 className="page-title" style={{ fontSize:38 }}>Sign in to BloodScore</h1>
        <div className="role-grid">
          <label><input type="radio" name="role" /> Requester</label>
          <label><input type="radio" name="role" /> Donor</label>
          <label><input type="radio" name="role" /> Admin</label>
        </div>
        <div className="field"><label>Email</label><input type="email" required placeholder="name@example.com" /></div>
        <div className="field"><label>Password</label><input type="password" required /></div>
        <button className="button button-primary" type="submit" style={{ width:"100%" }}>Continue</button>
        <p style={{ fontSize:12, color:"#687181", marginTop:18 }}>Demo UI: live authentication activates when a Supabase project is configured.</p>
      </form>
    </main>
  );
}
