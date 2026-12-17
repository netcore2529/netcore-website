import { Link } from "react-router-dom";
import { SERVICES } from "../data.js";
import { usePageTitle } from "../hooks.js";
import HeroBackground from "../components/HeroBackground.jsx";
import { Packages, WhyUs, Industries, Workflow, CtaBand } from "../components/Sections.jsx";

function Hero() {
  return (
    <section className="hero hero-banner">
      <HeroBackground />
      <div className="wrap hero-content">
        <p className="kicker">IT services for growing businesses in Bengaluru</p>
        <h1>Connecting technology. Enabling growth.</h1>
        <p className="lead">
          We set up, secure and support dependable IT for offices, clinics, retail stores, factories and SMEs across
          Bengaluru: devices, networks, Microsoft 365, CCTV, access systems and AMC support from one team.
        </p>
        <div className="actions">
          <Link className="btn" to="/contact">
            Request a quotation
          </Link>
          <Link className="btn btn-ghost" to="/services">
            See our services
          </Link>
        </div>
      </div>
    </section>
  );
}

function SophosEmbed() {
  return (
    <section className="section">
      <div className="wrap">
        <iframe
          className="partner-embed"
          src="https://www.sophos.com/en-us/site-in-a-box?partner_referral_id=001aJ00001AtjhRQAR"
          title="Sophos cybersecurity solutions"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}

export default function Home() {
  usePageTitle("");
  return (
    <>
      <Hero />
      <SophosEmbed />
      <section className="section">
        <div className="wrap">
          <h2>Everything your workplace runs on</h2>
          <p className="section-lead">Nine service areas, one technology partner.</p>
          <div className="cards">
            {SERVICES.map((s) => (
              <Link key={s.id} to={`/services?s=${s.id}`} className="card">
                <h3>{s.name}</h3>
                <p>{s.summary}</p>
                <span className="more">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Packages />
      <WhyUs />
      <Industries />
      <Workflow />
      <CtaBand />
    </>
  );
}
