// Links to HindustanIndex.com (public information on Bihar and India), shown
// as a button bar on the home page (just above "Choose Your Legal Service") and
// on the Hindi home page /hi (just below its header). Labels in en and hi.
// Plain followable links in the prerendered HTML, so search engines see them
// as well as visitors.
//
// Designations are per state: Bihar has both a Mukhiya (Gram Panchayat) and a
// Sarpanch (Gram Kachahari); Jharkhand has a Mukhiya only.

const SITE = "https://hindustanindex.com";

export const hindustanIndex = {
  site: `${SITE}/`,
  eyebrow: { en: "Free public information", hi: "मुफ़्त सार्वजनिक जानकारी" },
  ariaLabel: { en: "Public information on HindustanIndex.com", hi: "HindustanIndex.com पर सार्वजनिक जानकारी" },
  primary: {
    href: `${SITE}/bihar/elected-representatives`,
    label: { en: "Find Mukhiya & Sarpanch", hi: "मुखिया और सरपंच खोजें" },
    note: { en: "Bihar", hi: "बिहार" },
  },
  links: [
    { href: `${SITE}/bihar`, icon: "book", label: { en: "Bihar at a Glance", hi: "बिहार एक नज़र में" } },
    { href: `${SITE}/bihar/districts`, icon: "pin", label: { en: "Bihar Districts", hi: "बिहार के ज़िले" } },
    { href: `${SITE}/bihar/villages`, icon: "home", label: { en: "Find My Village", hi: "अपना गाँव खोजें" } },
    { href: `${SITE}/bihar/land-records`, icon: "doc", label: { en: "Bihar Land Records", hi: "बिहार भूमि अभिलेख" } },
    { href: `${SITE}/bihar/urban-local-bodies`, icon: "building", label: { en: "Nagar Nigam & Parishad", hi: "नगर निगम और नगर परिषद" } },
    { href: `${SITE}/tools/pincode-finder`, icon: "mail", label: { en: "PIN Code Finder", hi: "पिन कोड खोजें" } },
    { href: `${SITE}/jharkhand/elected-representatives`, icon: "users", label: { en: "Jharkhand Mukhiya", hi: "झारखंड के मुखिया" } },
    { href: `${SITE}/`, icon: "search", label: { en: "All India Portal", hi: "पूरे भारत का पोर्टल" } },
  ],
};
