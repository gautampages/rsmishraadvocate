// Links to HindustanIndex.com (public information on Bihar and India), shown
// as a button bar just above "Choose Your Legal Service" on the home page.
// Plain followable links in the prerendered HTML, so search engines see them
// as well as visitors.
//
// Designations are per state: Bihar has both a Mukhiya (Gram Panchayat) and a
// Sarpanch (Gram Kachahari); Jharkhand has a Mukhiya only.

const SITE = "https://hindustanindex.com";

export const hindustanIndex = {
  site: `${SITE}/`,
  primary: {
    href: `${SITE}/bihar/elected-representatives`,
    label: "Find Mukhiya & Sarpanch",
    labelHi: "मुखिया और सरपंच खोजें",
    note: "Bihar",
  },
  links: [
    { href: `${SITE}/bihar`, label: "Bihar at a Glance", icon: "book" },
    { href: `${SITE}/bihar/districts`, label: "Bihar Districts", icon: "pin" },
    { href: `${SITE}/bihar/villages`, label: "Find My Village", icon: "home" },
    { href: `${SITE}/bihar/land-records`, label: "Bihar Land Records", icon: "doc" },
    { href: `${SITE}/bihar/urban-local-bodies`, label: "Nagar Nigam & Parishad", icon: "building" },
    { href: `${SITE}/tools/pincode-finder`, label: "PIN Code Finder", icon: "mail" },
    { href: `${SITE}/jharkhand/elected-representatives`, label: "Jharkhand Mukhiya", icon: "users" },
    { href: `${SITE}/`, label: "All India Portal", icon: "search" },
  ],
};
