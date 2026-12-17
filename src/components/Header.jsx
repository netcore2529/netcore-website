import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SERVICES } from "../data.js";

const NAV = [
  ["/", "Home"],
  ["/about", "About us"],
];

function Logo() {
  return (
    <Link className="logo" to="/" aria-label="NetCore Technologies home">
      <img src="/logo-mark.png" alt="" width="46" height="34" />
      <span>
        <b>
          Net<i>Core</i>
        </b>
        <small>Technologies</small>
      </span>
    </Link>
  );
}

function ServicesDropdown({ close }) {
  const [open, setOpen] = useState(false);
  const pick = () => {
    setOpen(false);
    close();
  };
  return (
    <div
      className={open ? "drop open" : "drop"}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="drop-head">
        <NavLink to="/services" onClick={pick}>
          Services
        </NavLink>
        <button
          type="button"
          className="drop-btn"
          aria-expanded={open}
          aria-controls="services-menu"
          aria-label={open ? "Hide services list" : "Show services list"}
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 12 8" aria-hidden="true">
            <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <ul id="services-menu" className="drop-menu">
        {SERVICES.map((s) => (
          <li key={s.id}>
            <Link to={`/services?s=${s.id}`} onClick={pick}>
              {s.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <div className="wrap header-row">
        <Logo />
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"}>
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close}>
              {label}
            </NavLink>
          ))}
          <ServicesDropdown close={close} />
          <NavLink to="/contact" className="btn btn-sm" onClick={close}>
            Request a quote
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
