import Link from "next/link";

const features = [
  ["01", "Smart matching", "Evaluate compatible inventory and eligible donors with a traceable score."],
  ["02", "Human supervised", "Authorized staff review every recommendation and override with an audit trail."],
  ["03", "Emergency aware", "Prioritize urgent requests while keeping clinical judgment in the loop."],
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div>
            <span className="eyebrow">Intelligent emergency response</span>
            <h1>Every second counts.<br /><em>Every decision matters.</em></h1>
            <p className="hero-copy">BloodScore helps authorized teams find the safest and fastest verified route to fulfill an emergency blood request.</p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/request">Create emergency request</Link>
              <Link className="button button-ghost" href="/track">Track a request</Link>
            </div>
            <div className="safety-note">Decision support only — clinical release and transfusion approval remain with qualified professionals.</div>
          </div>
          <div className="hero-panel">
            <div className="pulse-mark">+</div>
            <div>
              <span>Live response overview</span>
              <strong>System ready</strong>
            </div>
            <div className="metric"><b>24</b><span>Verified banks</span></div>
            <div className="metric"><b>186</b><span>Available units</span></div>
          </div>
        </div>
      </section>
      <section className="features-section">
        <div className="section-heading">
          <span className="eyebrow">How BloodScore helps</span>
          <h2>One urgent request.<br />A clearer path forward.</h2>
        </div>
        <div className="feature-grid">
          {features.map(([number, title, copy]) => (
            <article className="feature-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
