import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Sora } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AiAtmosphere } from "@/components/layout/AiAtmosphere";
import { Providers } from "@/components/Providers";
import { profile, siteUrl } from "@/content/profile";
import "./globals.css";

const soraSans = Sora({ variable: "--font-geist-sans", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const plexMono = IBM_Plex_Mono({ variable: "--font-geist-mono", subsets: ["latin"], weight: ["400", "500", "600"] });

const description =
  "Subhash Salunkhe — AI and full-stack engineer building enterprise AI workflow automation systems, agentic products, and developer infrastructure for production delivery.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — AI & Software Engineer`,
    template: `%s — ${profile.name}`,
  },
  description,
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  keywords: ["AI Engineer", "LangGraph", "Agentic workflows", "FastAPI", "Next.js", "Full-stack", "Developer infrastructure"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: `${profile.name} — AI & Software Engineer`,
    description,
    siteName: profile.name,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — AI & Software Engineer`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#07080b",
  colorScheme: "dark",
};

/**
 * Root HTML layout for global metadata, navigation and persistent ambient visuals.
 *
 * @param props - Layout props.
 * @param props.children - Route content rendered inside the main landmark.
 * @returns The application shell.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${soraSans.variable} ${plexMono.variable}`}>
      <body className="relative flex min-h-dvh flex-col overflow-x-clip">
        <AiAtmosphere />
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-ink px-4 py-2 text-sm text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Providers>
          <div className="relative z-10 flex min-h-dvh flex-col">
            <Navbar />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
