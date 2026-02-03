import LeadForm from "./components/LeadForm";
import LiveOps from "./components/LiveOps";
import HoneypotConsole from "./components/HoneypotConsole";

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="logo" href="#top">
            AegisHive <span>Labs</span>
          </a>
          <nav className="nav-links">
            <a href="#solution">Solution</a>
            <a href="#flow">Flow</a>
            <a href="#signals">Signals</a>
            <a href="#platform">Platform</a>
            <a href="#lab">Honeypot</a>
            <a href="#live">Realtime</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn btn--primary" href="#contact">
            Request pilot
          </a>
        </div>
      </header>

      <main className="stage" id="top">
        <section className="hero section" id="solution">
          <div className="hero__intro">
            <p className="eyebrow">Challenge 2</p>
            <h1>Build an Agentic AI Honeypot System that</h1>
            <p className="section-lede">
              Turn scam traffic into structured evidence with adaptive personas, human
              oversight, and compliance-first telemetry.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#contact">
                Request pilot
              </a>
              <a className="btn btn--ghost" href="#platform">
                View architecture
              </a>
            </div>
          </div>

          <div className="card">
            <div className="card__pattern" aria-hidden="true" />
            <div className="badge">Challenge 2</div>
            <h2 className="title">Build an Agentic AI Honeypot System that</h2>
            <div className="divider" />
            <div className="features">
              <article className="feature">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v12h10V6H7Zm5 3.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5Zm-4 7.5a4 4 0 0 1 8 0H8Z" />
                  </svg>
                </div>
                <p>User can hand-off the interaction to, once the scam is detected</p>
              </article>

              <article className="feature">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 5h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2v6h2v2.2L8.8 13H20V7H4Z" />
                  </svg>
                </div>
                <p>Keeps scammers engaged using a realistic human persona</p>
              </article>

              <article className="feature">
                <div className="icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2 2 7v2h20V7l-10-5Zm8 7H4v9h3v-5h10v5h3V9Zm-5 4H9v5h6v-5Z" />
                  </svg>
                </div>
                <p>Extracts bank details, UPI IDs &amp; phishing links for law enforcement</p>
              </article>
            </div>
          </div>

          <div className="hero__foot">
            <div className="hero__meta">
              <span className="pill">Real-time scoring</span>
              <span className="pill">Human in the loop</span>
              <span className="pill">Evidence ready</span>
            </div>
            <div className="hero__trusted">
              <p>Trusted by incident response teams at</p>
              <div className="logo-row">
                <span>SignalCore</span>
                <span>VigilOps</span>
                <span>HexaSafe</span>
                <span>Northwatch</span>
              </div>
            </div>
          </div>
        </section>

        <section className="flow section" id="flow">
          <div className="section-header">
            <p className="eyebrow">System Flow</p>
            <h2>Four-stage agentic loop</h2>
            <p className="section-lede">
              Every interaction is classified, engaged, and documented in a closed loop that
              keeps responders in control while the agent handles the heavy lifting.
            </p>
          </div>
          <div className="flow__grid">
            <article className="flow-card">
              <span className="flow-card__num">01</span>
              <h3>Detect</h3>
              <p>Behavioral and linguistic signals flag scam intent in seconds.</p>
            </article>
            <article className="flow-card">
              <span className="flow-card__num">02</span>
              <h3>Engage</h3>
              <p>Adaptive personas keep the attacker focused and cooperative.</p>
            </article>
            <article className="flow-card">
              <span className="flow-card__num">03</span>
              <h3>Extract</h3>
              <p>Gather payment rails, links, and account markers without escalation.</p>
            </article>
            <article className="flow-card">
              <span className="flow-card__num">04</span>
              <h3>Escalate</h3>
              <p>Route evidence to analysts with full context and timestamps.</p>
            </article>
          </div>
        </section>

        <section className="signals section" id="signals">
          <div className="signals__content">
            <p className="eyebrow">Signals</p>
            <h2>Capture what matters</h2>
            <p className="section-lede">
              Extract structured evidence without exposing real user data. Everything is
              recorded with trace IDs, conversation metadata, and enforcement-ready exports.
            </p>
            <div className="chip-row">
              <span className="chip">UPI IDs</span>
              <span className="chip">Bank aliases</span>
              <span className="chip">Phishing URLs</span>
              <span className="chip">Wallet tags</span>
              <span className="chip">Geo hints</span>
              <span className="chip">Device fingerprints</span>
            </div>
          </div>
          <div className="console">
            <div className="console__header">Live extraction log</div>
            <div className="console__body">
              <div className="console__line">
                <span className="tag tag--violet">Persona</span>
                New identity switched to "Sonal Patel" for trust alignment.
              </div>
              <div className="console__line">
                <span className="tag tag--blue">Evidence</span>
                Phishing URL captured and quarantined.
              </div>
              <div className="console__line">
                <span className="tag tag--rose">Payment</span>
                UPI ID tokenized and stored in secure vault.
              </div>
              <div className="console__line">
                <span className="tag tag--amber">Escalation</span>
                Analyst review requested with full transcript.
              </div>
            </div>
          </div>
        </section>

        <section className="platform section" id="platform">
          <div className="section-header">
            <p className="eyebrow">Architecture</p>
            <h2>Composable defense stack</h2>
          </div>
          <div className="platform__grid">
            <article className="platform-card">
              <h3>Persona Studio</h3>
              <p>Craft believable identities with guardrails and compliance presets.</p>
              <span className="platform-tag">Persona Ops</span>
            </article>
            <article className="platform-card">
              <h3>Engagement Engine</h3>
              <p>Multi-agent orchestration handles concurrent scam workflows.</p>
              <span className="platform-tag">Engage</span>
            </article>
            <article className="platform-card">
              <h3>Evidence Vault</h3>
              <p>Structured, hashed, and export-ready evidence in one secure stream.</p>
              <span className="platform-tag">Evidence</span>
            </article>
            <article className="platform-card">
              <h3>Human Console</h3>
              <p>Analysts can intervene, annotate, and hand off in seconds.</p>
              <span className="platform-tag">Oversight</span>
            </article>
          </div>
        </section>

        <section className="lab section" id="lab">
          <HoneypotConsole />
        </section>

        <section className="metrics section" id="metrics">
          <div className="section-header">
            <p className="eyebrow">Operations</p>
            <h2>Designed for response teams</h2>
          </div>
          <div className="metrics__grid">
            <article className="stat">
              <h3>2,148</h3>
              <p>Sandboxed conversations</p>
            </article>
            <article className="stat">
              <h3>87%</h3>
              <p>Engagement retention rate</p>
            </article>
            <article className="stat">
              <h3>4.1x</h3>
              <p>More evidence captured</p>
            </article>
            <article className="stat">
              <h3>12 min</h3>
              <p>Average time to hand-off</p>
            </article>
          </div>
        </section>

        <section className="live section" id="live">
          <LiveOps />
        </section>

        <section className="pricing section" id="pricing">
          <div className="section-header">
            <p className="eyebrow">Plans</p>
            <h2>Launch with the right footprint</h2>
          </div>
          <div className="pricing__grid">
            <article className="pricing-card">
              <h3>Pilot</h3>
              <p className="price">$8k<span>/mo</span></p>
              <ul>
                <li>Up to 2k conversations</li>
                <li>2 custom personas</li>
                <li>Weekly analyst review</li>
              </ul>
              <a className="btn btn--ghost" href="#contact">
                Start pilot
              </a>
            </article>
            <article className="pricing-card pricing-card--featured">
              <h3>Scale</h3>
              <p className="price">$24k<span>/mo</span></p>
              <ul>
                <li>Up to 20k conversations</li>
                <li>8 custom personas</li>
                <li>Real-time escalation</li>
              </ul>
              <a className="btn btn--primary" href="#contact">
                Book briefing
              </a>
            </article>
            <article className="pricing-card">
              <h3>Enterprise</h3>
              <p className="price">Custom</p>
              <ul>
                <li>Unlimited conversations</li>
                <li>Dedicated response pod</li>
                <li>Private deployment</li>
              </ul>
              <a className="btn btn--ghost" href="#contact">
                Talk to sales
              </a>
            </article>
          </div>
        </section>

        <section className="cta section" id="contact">
          <div className="cta__panel">
            <div>
              <p className="eyebrow">Ready for a pilot</p>
              <h2>Turn scam traffic into evidence</h2>
              <p className="section-lede">
                Launch a compliant sandbox, customize personas, and stream evidence to the
                systems your response team already trusts.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>

        <footer className="footer section">
          <div>
            <p>Agentic AI Honeypot System ? Challenge 2</p>
            <span>Built for proactive defense teams</span>
          </div>
          <div className="footer-links">
            <a href="#solution">Solution</a>
            <a href="#flow">Flow</a>
            <a href="#signals">Signals</a>
            <a href="#contact">Contact</a>
          </div>
        </footer>
      </main>
    </>
  );
}
