/** Identity and contact details. Source: resume (Nov 2026). */
export const profile = {
  name: "Subhash Salunkhe",
  role: "AI & Software Engineer · Full Stack Platforms",
  identities: ["AI Engineer", "Software Engineer", "Full-Stack Developer"],
  education: "M.Tech, IIT Guwahati",
  company: "Bajaj Finserv — Product Engineering",
  location: "Pune, India",
  positioning:
    "I build enterprise AI systems, production-grade developer platforms, and reliable automation workflows that convert ambiguity into delivery.",
  headline: "Enterprise AI. Built to Ship.",
  intro:
    "I design and deliver enterprise AI workflow systems, governed developer tooling, and full-stack products with measurable outcomes, reliability gates, and clean execution.",
  email: "subhashiitg55@gmail.com",
  whatsapp: {
    number: "+91 77570 71611",
    href: "https://wa.me/917757071611",
  },
  links: {
    github: "https://github.com/subhashiitg55-dev",
    linkedin: "https://linkedin.com/in/subhash-salunkhe-1a0073283",
  },
  photo: {
    src: "/images/profile/subhash-salunkhe.jpg",
    alt: "Portrait of Subhash Salunkhe",
    width: 768,
    height: 1152,
  },
  resume: {
    href: "/Subhash_Salunkhe_Resume_Updated.pdf",
    fileName: "Subhash_Salunkhe_Resume_Updated.pdf",
  },
} as const;

/** Production URL used for canonical links, sitemap and Open Graph. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
