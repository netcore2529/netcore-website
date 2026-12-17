import { Link } from "react-router-dom";
import { CONTACT, SERVICES } from "../data.js";
import SocialLinks from "./SocialLinks.jsx";

const EXPLORE = [
  ["/", "Home"],
  ["/about", "About us"],
  ["/contact", "Contact us"],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <img
            className="footer-logo"
            src="/logo-dark.png"
            alt="NetCore Technologies: Connecting Technology. Enabling Growth."
            width="220"
            height="143"
          />
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="foot-links">
            {EXPLORE.map(([to, label]) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul className="foot-links">
            {SERVICES.map((s) => (
              <li key={s.id}>
                <Link to={`/services?s=${s.id}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <p>
            <strong className="foot-label">E-mail: </strong>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
          <p>
            <strong className="foot-label">Mobile No.: </strong>
            <a href={CONTACT.tel}>{CONTACT.phone}</a>
          </p>
          <p>
            <strong className="foot-label">Address: </strong>
            <a href={CONTACT.map} target="_blank" rel="noopener noreferrer">
              {CONTACT.address}
            </a>
          </p>
          <p>Service area: {CONTACT.area}</p>
          <SocialLinks />
        </div>
      </div>
      <div className="wrap foot-base">© {new Date().getFullYear()} NetCore Technologies. All rights reserved.</div>
    </footer>
  );
}
