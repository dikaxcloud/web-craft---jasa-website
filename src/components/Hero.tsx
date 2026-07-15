"use client"

import BlurText from "./BlurText"
import CountUp from "./CountUp"
import Aurora from "./Aurora"
import { useTheme } from "./ThemeProvider"

export default function Hero() {
  const { theme } = useTheme()

  return (
    <section className="relative min-h-screen flex items-center pt-[70px] overflow-hidden" id="home">
      {/* Aurora background — only in dark mode */}
      {theme === "dark" && (
        <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
          <div className="absolute inset-0">
            <Aurora
              colorStops={["#863bff", "#6366f1", "#47bfff"]}
              amplitude={0.8}
              blend={0.6}
              speed={0.8}
            />
          </div>
        </div>
      )}

      {/* Light mode subtle bg */}
      {theme === "light" && (
        <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.06)_0%,transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.04)_0%,transparent_60%)]" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(124,58,237,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.04) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>
      )}

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 py-12 md:py-20">
        <div className="max-w-[800px] mx-auto text-center">
          {/* Badge */}
          <div className="inline-block text-xs font-semibold px-5 py-2 rounded-full bg-[var(--glow)] border border-[var(--border)] text-[var(--primary-light)] mb-6 animate-fadeIn">
            🚀 Jasa Pembuatan Website Profesional
          </div>

          {/* Heading — BlurText */}
          <div className="mb-4">
            <BlurText
              text="Kami Wujudkan Website Impianmu"
              delay={80}
              animateBy="words"
              direction="top"
              className="text-[clamp(2.25rem,6vw,4rem)] font-black leading-[1.1] tracking-[-0.02em] justify-center text-[var(--text)]"
            />
          </div>

          {/* Sub */}
          <p className="text-[clamp(1rem,2vw,1.1875rem)] text-[var(--text-muted)] max-w-[600px] mx-auto mb-8 leading-relaxed">
            Dari landing page hingga AI automation — solusi website modern dengan desain keren, cepat, &amp; optimasi SEO. Mulai dari{" "}
            <strong className="text-[var(--primary-light)] font-bold">Rp300.000</strong>!
          </p>

          {/* CTA */}
          <div className="flex items-center justify-center gap-3 md:gap-4 flex-wrap">
            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold text-white rounded-full bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] hover:shadow-[0_8px_30px_var(--glow-strong)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Lihat Paket Harga
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 md:px-8 py-3.5 md:py-4 text-sm md:text-base font-semibold text-[var(--text)] rounded-full border-2 border-[var(--border)] hover:border-[var(--primary)] hover:bg-[var(--glow)] hover:-translate-y-0.5 transition-all duration-300"
            >
              Lihat Portfolio
            </a>
          </div>

          {/* Stats — CountUp */}
          <div className="flex justify-center mt-10 md:mt-12 pt-8 border-t border-[var(--border)]">
            <div className="grid grid-cols-3 gap-4 md:gap-12">
              <div className="flex flex-col items-center">
                <span className="text-xl md:text-2xl font-extrabold gradient-text">
                  <CountUp to={50} duration={2} /><span className="text-lg md:text-xl">+</span>
                </span>
                <span className="text-[10px] md:text-xs text-[var(--text-muted)] mt-1 text-center">Project Selesai</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xl md:text-2xl font-extrabold gradient-text">
                  <CountUp to={98} duration={2} /><span className="text-lg md:text-xl">%</span>
                </span>
                <span className="text-[10px] md:text-xs text-[var(--text-muted)] mt-1 text-center">Kepuasan Klien</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-xl md:text-2xl font-extrabold gradient-text">
                  <CountUp to={24} duration={2} /><span className="text-lg md:text-xl"> Jam</span>
                </span>
                <span className="text-[10px] md:text-xs text-[var(--text-muted)] mt-1 text-center">Fast Response</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
