/** Identity and contact details. Source: resume (Nov 2026). */
export const profile = {
  name: "Subhash Salunkhe",
  role: "Software Engineer · Full Stack & AI",
  identities: ["AI Engineer", "Software Engineer", "Full-Stack Developer"],
  education: "M.Tech, IIT Guwahati",
  company: "Bajaj Finserv — Product Engineering",
  location: "Pune, India",
  positioning:
    "I engineer intelligent systems, build scalable software platforms, and create infrastructure that makes AI-powered development reliable.",
  headline: "Engineering Intelligence. Building What's Next.",
  intro:
    "I build intelligent software systems, AI-powered engineering platforms, and scalable developer infrastructure that turn complex ideas into production-ready solutions.",
  email: "subhashiitg55@gmail.com",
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
    href: "/Subhash_Salunkhe_Resume.pdf",
    fileName: "Subhash_Salunkhe_Resume.pdf",
  },
} as const;

/** Production URL used for canonical links, sitemap and Open Graph. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
