import { contact } from "../data/content";
import { Icon } from "./Icons";

/**
 * The calling-hours note that follows every phone number on the site.
 *
 * The advocate is in court from 10 AM to 5 PM, so a call made in office
 * hours goes unanswered — and a visitor who sees "Open Now" beside the
 * number has every reason to make one. This sits beside each tel: link so
 * the hours are read before the call is placed, not discovered after it
 * rings out. The wording lives in content.js (contact.callNote and friends).
 *
 *   compact — one line ("Calls 7:00 – 9:30 AM & 6:00 – 10:00 PM · in court
 *             10 AM – 5 PM") for mastheads, the footer and the hero card
 *   tone    — "light" on navy backgrounds
 *   lang    — "hi" renders the Hindi twin
 */
export default function CallHours({ compact = false, tone, lang = "en", className = "" }) {
  const hi = lang === "hi";
  const classes = ["callhours", compact && "callhours--compact", tone && `callhours--${tone}`, className]
    .filter(Boolean)
    .join(" ");

  let body;
  if (compact) {
    body = hi ? (
      <>
        फ़ोन <strong>{contact.callHoursHi}</strong> · {contact.courtHoursHi} अदालत में
      </>
    ) : (
      <>
        Calls <strong>{contact.callHours}</strong> · in court {contact.courtHours}
      </>
    );
  } else {
    body = hi ? contact.callNoteHi : contact.callNote;
  }

  return (
    <p className={classes} lang={hi ? "hi" : undefined}>
      <Icon name="clock" width={15} height={15} />
      <span>{body}</span>
    </p>
  );
}
