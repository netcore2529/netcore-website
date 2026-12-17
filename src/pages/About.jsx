import { usePageTitle } from "../hooks.js";
import { PageHead, Industries, WhyUs, Workflow, OurWork, CtaBand } from "../components/Sections.jsx";

export default function About() {
  usePageTitle("About us");
  return (
    <>
      <PageHead kicker="About us" title="Dependable IT for growing organisations">
        NetCore Technologies helps growing organisations build, maintain and support dependable IT environments.
      </PageHead>
      <section className="section">
        <div className="wrap about-grid">
          <article className="about-card">
            <h3>Our focus</h3>
            <p>
              Practical technology support for day-to-day operations, connectivity, security, business email and office
              growth.
            </p>
          </article>
          <article className="about-card">
            <h3>Our approach</h3>
            <p>Clear communication, thoughtful planning and solutions aligned to your working environment.</p>
          </article>
          <article className="about-card">
            <h3>Where we work</h3>
            <p>
              Based in Yelahanka, we serve businesses across Bengaluru (Bangalore): offices, clinics, retail stores,
              factories and SMEs, from a single new workplace to a growing multi-site setup.
            </p>
          </article>
        </div>
      </section>
      <Industries />
      <WhyUs />
      <Workflow band />
      <OurWork />
      <CtaBand />
    </>
  );
}
