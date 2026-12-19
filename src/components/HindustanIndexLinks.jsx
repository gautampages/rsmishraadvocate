import { hindustanIndex } from "../data/hindustanIndex";
import { Icon } from "./Icons";

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

/**
 * Button bar of HindustanIndex.com links: "Find Mukhiya & Sarpanch" and the
 * other pages. On the home page it ends the hero, just above "Choose Your Legal
 * Service"; on /hi it follows the header, in Hindi (lang="hi"). Ordinary links,
 * so a click goes straight to the page and the links are in the prerendered HTML.
 */
export default function HindustanIndexLinks({ lang = "en" }) {
  const { primary, links, site, eyebrow, ariaLabel } = hindustanIndex;
  // The primary button carries its label in the other language as a second line.
  const other = lang === "hi" ? "en" : "hi";
  return (
    <nav className="hindex" aria-label={ariaLabel[lang]}>
      <div className="hindex__lead">
        <span className="hindex__eyebrow">
          {eyebrow[lang]} &middot;{" "}
          <a href={site}>HindustanIndex.com</a>
        </span>
        <a className="hindex__primary" href={primary.href}>
          <Icon name="users" width={26} height={26} />
          <span className="hindex__primarytext">
            <strong>{primary.label[lang]}</strong>
            <span>
              <span lang={other}>{primary.label[other]}</span> &middot; {primary.note[lang]}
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
              <span>{l.label[lang]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
