import { hindustanIndex } from "../data/hindustanIndex";
import { Icon } from "./Icons";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

/**
 * Button bar at the end of the home page hero, just above "Choose Your Legal
 * Service": "Find Mukhiya & Sarpanch" and the other HindustanIndex.com pages.
 * Ordinary links, so a click goes straight to the page and the links are in
 * the prerendered HTML.
 */
export default function HindustanIndexLinks() {
  const { primary, links, site } = hindustanIndex;
  return (
    <nav className="hindex" aria-label="Public information on HindustanIndex.com">
      <div className="hindex__lead">
        <span className="hindex__eyebrow">
          Free public information &middot;{" "}
          <a href={site}>HindustanIndex.com</a>
        </span>
        <a className="hindex__primary" href={primary.href}>
          <Icon name="users" width={26} height={26} />
          <span className="hindex__primarytext">
            <strong>{primary.label}</strong>
            <span>
              <span lang="hi">{primary.labelHi}</span> &middot; {primary.note}
            </span>
          </span>
          <Arrow />
        </a>
      </div>
      <ul className="hindex__links">
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              <Icon name={l.icon} width={18} height={18} />
              <span>{l.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
