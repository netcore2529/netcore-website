import { CONTACT, SOCIAL } from "../data.js";
import { Icons } from "./Icons.jsx";

export default function SocialLinks({ className = "" }) {
  // [icon key, label, href, opens in new tab]
  const links = [
    ["whatsapp", "WhatsApp", CONTACT.wa, true],
    ["instagram", "Instagram", SOCIAL.instagram, true],
    ["mail", "Email", `mailto:${CONTACT.email}`, false],
    ["linkedin", "LinkedIn", SOCIAL.linkedin, true],
  ];
  return (
    <ul className={`social ${className}`}>
      {links.map(([key, label, href, external]) => (
        <li key={key}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {Icons[key]}
          </a>
        </li>
      ))}
    </ul>
  );
}
