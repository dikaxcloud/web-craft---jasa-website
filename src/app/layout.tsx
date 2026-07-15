import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"
import ThemeProvider from "@/components/ThemeProvider"

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "WebCraft - Jasa Pembuatan Website Profesional | AI Automation & Landing Page",
  description:
    "Jasa Pembuatan Website Profesional. AI Automation, Landing Page, Company Profile, dan berbagai website modern dengan teknologi terkini. Mulai dari Rp300rb!",
  keywords: [
    "jasa pembuatan website",
    "landing page",
    "company profile",
    "AI automation",
    "web development",
    "website murah",
  ],
  authors: [{ name: "WebCraft" }],
  robots: "index, follow",
  metadataBase: new URL("https://webcraft.id"),
  openGraph: {
    title: "WebCraft - Jasa Pembuatan Website Profesional",
    description:
      "AI Automation, Landing Page, Company Profile, dan website modern lainnya. Mulai dari Rp300rb!",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebCraft - Jasa Pembuatan Website Profesional",
    description:
      "AI Automation, Landing Page, Company Profile, dan website modern lainnya. Mulai dari Rp300rb!",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={cn(geist.variable)} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0a0a1a" media="(prefers-color-scheme: dark)" />
        <meta name="theme-color" content="#f8f9fc" media="(prefers-color-scheme: light)" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="canonical" href="https://webcraft.id" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  history.scrollRestoration = 'manual';
                  window.scrollTo(0, 0);
                  var theme = localStorage.getItem('webcraft-theme');
                  if (theme !== 'light' && theme !== 'dark') { theme = 'dark'; }
                  document.documentElement.classList.add(theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased" style={{ background: "var(--bg)", color: "var(--text)" }} suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
