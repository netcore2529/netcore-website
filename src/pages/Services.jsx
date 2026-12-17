import { Link, useSearchParams } from "react-router-dom";
import { SERVICES } from "../data.js";
import { usePageTitle } from "../hooks.js";
import { PageHead, Packages, AmcComparison, CtaBand } from "../components/Sections.jsx";

export default function Services() {
  usePageTitle("Services");
  const [params, setParams] = useSearchParams();
  const requested = params.get("s");
  const activeId = SERVICES.some((s) => s.id === requested) ? requested : SERVICES[0].id;
  const active = SERVICES.find((s) => s.id === activeId);

  return (
    <>
      <PageHead kicker="Services" title="What we do">
        From a new office setup to ongoing support, choose the services your workplace needs.
      </PageHead>
      <section className="section">
        <div className="wrap services">
          <div className="tabs" role="tablist" aria-label="Services">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={activeId === s.id}
                aria-controls="service-panel"
                className={activeId === s.id ? "tab on" : "tab"}
                onClick={() => setParams({ s: s.id }, { replace: true })}
              >
                {s.name}
              </button>
            ))}
          </div>
          <div className="panel" id="service-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`}>
            <h3>{active.name}</h3>
            <p>{active.summary}</p>
            <ul className="ticks">
              {active.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            {active.note && <p className="note">{active.note}</p>}
            <Link className="btn btn-sm" to={`/contact?service=${encodeURIComponent(active.name)}`}>
              Request a quote for {active.name.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>
      <Packages />
      <AmcComparison />
      <CtaBand />
    </>
  );
}
