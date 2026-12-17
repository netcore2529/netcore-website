import { Link } from "react-router-dom";
import {
  SECTORS, REASONS, PACKAGES, STEPS, AMC_COLUMNS, AMC_ROWS, PROOF_ITEMS,
} from "../data.js";

export function PageHead({ kicker, title, children }) {
  return (
    <section className="page-head">
      <div className="wrap">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        {children && <p className="lead">{children}</p>}
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section className="section band">
      <div className="wrap">
        <h2>Industries we serve</h2>
        <dl className="sectors">
          {SECTORS.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="section">
      <div className="wrap why">
        <div>
          <h2>Why NetCore Technologies?</h2>
          <p className="section-lead">Practical, transparent and dependable IT for businesses across Bengaluru.</p>
        </div>
        <ul className="reasons">
          {REASONS.map((r) => (
            <li key={r.title}>
              <b>{r.title}</b>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta">
      <div className="wrap cta-row">
        <h2>Tell us what your workplace needs.</h2>
        <Link className="btn" to="/contact">
          Request a quotation
        </Link>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section className="section band">
      <div className="wrap">
        <p className="kicker dark">Proposed service packages</p>
        <h2>Simple packages for common needs</h2>
        <p className="section-lead">
          Start with the package closest to your workplace. We adjust the scope to your site, devices and team.
        </p>
        <div className="plans">
          {PACKAGES.map((p) => (
            <article className="plan" key={p.name}>
              <h3>{p.name}</h3>
              <p className="plan-for">{p.for}</p>
              <ul className="ticks">
                {p.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <Link className="btn btn-sm" to={`/contact?service=${encodeURIComponent(p.name)}`}>
                Request a quotation
              </Link>
            </article>
          ))}
        </div>
        <p className="note">Pricing and response times are confirmed after we assess your site and agree the exact scope.</p>
      </div>
    </section>
  );
}

export function Workflow({ band }) {
  return (
    <section className={band ? "section band" : "section"}>
      <div className="wrap">
        <h2>Our project workflow</h2>
        <p className="section-lead">A clear, step-by-step process, so you know what happens at every stage.</p>
        <ol className="steps">
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
              <b>{title}</b>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AmcComparison() {
  return (
    <section className="section" id="amc">
      <div className="wrap">
        <h2>AMC comparison</h2>
        <p className="section-lead">
          Annual maintenance contracts that set out what is covered, how often we visit and what is charged separately.
        </p>
        <div className="table-wrap">
          <table className="amc">
            <thead>
              <tr>
                <th scope="col">Terms</th>
                {AMC_COLUMNS.map((c) => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AMC_ROWS.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {Array.isArray(value) ? (
                    value.map((cell, i) => <td key={i}>{cell}</td>)
                  ) : (
                    <td colSpan={3}>{value}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note">
          Indicative terms. Final scope, visit schedule, response targets and charges are confirmed in a written AMC
          agreement after a site assessment.
        </p>
      </div>
    </section>
  );
}

export function OurWork() {
  return (
    <section className="section">
      <div className="wrap why">
        <div>
          <h2>Our work</h2>
          <p className="section-lead">We let real installations speak for us, and we respect our clients' privacy.</p>
        </div>
        <ul className="reasons">
          {PROOF_ITEMS.map(([title, text]) => (
            <li key={title}>
              <b>{title}</b>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
