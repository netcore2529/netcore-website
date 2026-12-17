import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CONTACT, contactOptions } from "../data.js";
import { usePageTitle } from "../hooks.js";
import { PageHead } from "../components/Sections.jsx";
import SocialLinks from "../components/SocialLinks.jsx";

// Enquiries are delivered by email through FormSubmit (no backend needed).
// The first submission triggers a one-time activation email from FormSubmit.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT.email}`;

export default function Contact() {
  usePageTitle("Contact us");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [params] = useSearchParams();
  const options = contactOptions();
  const preselected = options.includes(params.get("service")) ? params.get("service") : "";

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) {
      setStatus("sent"); // bot filled the honeypot: pretend success
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `New website enquiry from ${data.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === "false") throw new Error("Send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <PageHead kicker="Contact & enquiry" title="Request a quotation">
        Share your location, requirements and preferred timeline. We will reply with a clear, itemised quotation and
        next steps.
      </PageHead>
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2>Get in touch</h2>
            <p className="contact-intro">
              Email us or use the form to request a quotation. Site visits are arranged after an initial discussion.
            </p>
            <ul className="details">
              <li className="wide">
                <span>E-mail</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <span>Mobile No.</span>
                <a href={CONTACT.tel}>{CONTACT.phone}</a>
                <a className="map-link" href={CONTACT.wa} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp →
                </a>
              </li>
              <li>
                <span>Service area</span>
                {CONTACT.area}
              </li>
              <li className="wide">
                <span>Address</span>
                {CONTACT.address}
                <a className="map-link" href={CONTACT.map} target="_blank" rel="noopener noreferrer">
                  View on Google Maps →
                </a>
              </li>
              <li className="wide">
                <span>Follow us</span>
                <SocialLinks className="on-light" />
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="form">
            <p className="hp" aria-hidden="true">
              <label>
                Leave blank <input name="_honey" tabIndex="-1" autoComplete="off" />
              </label>
            </p>
            <label>
              Name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Phone (optional)
              <input name="phone" type="tel" autoComplete="tel" />
            </label>
            <label>
              Workplace location
              <input name="location" placeholder="e.g. Yelahanka, Bangalore" />
            </label>
            <label>
              Service needed
              {/* key forces the select to re-apply defaultValue when the ?service= param changes */}
              <select name="service" defaultValue={preselected} key={preselected}>
                <option value="" disabled>
                  Select a service or package
                </option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <label>
              Requirements and timeline
              <textarea name="message" rows="4" required />
            </label>
            <button className="btn" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Request a quotation"}
            </button>
            <p role="status" className={`status ${status}`}>
              {status === "sent" && "Thank you. Your request has been sent and we will get back to you shortly."}
              {status === "error" && `Could not send your request. Please email us at ${CONTACT.email}.`}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
