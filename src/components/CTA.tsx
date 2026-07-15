"use client"

import FadeContent from "./FadeContent"
import Magnet from "./Magnet"

export default function CTA() {
  return (
    <section className="py-20 md:py-24 relative" id="contact">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeContent>
          <div className="relative text-center rounded-[calc(var(--radius-card)*1.5)] p-8 md:p-16 overflow-hidden bg-[linear-gradient(135deg,var(--glow-strong),transparent)] border border-[var(--border)]">
            <div
              className="absolute top-[-50%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,var(--glow-strong)_0%,transparent_70%)] pointer-events-none"
              aria-hidden="true"
            />

            <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold mb-3 relative z-10 text-[var(--text)]">
              Siap Bikin Website Impian?
            </h2>
            <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto mb-8 leading-relaxed relative z-10">
              Konsultasi gratis dulu — tanpa biaya, tanpa kewajiban. Ceritain aja kebutuhan kamu, kita bantu kasih solusi terbaik!
            </p>
            <div className="flex gap-4 justify-center flex-wrap relative z-10">
              <Magnet padding={50} magnetStrength={2}>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white rounded-full bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] transition-all duration-300 hover:shadow-[0_8px_30px_var(--glow-strong)]"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/>
                    <path d="M9 10a.5.5 0 0 0 0 1 4.5 4.5 0 0 0 4.5 4.5.5.5 0 0 0 0-1A3.5 3.5 0 0 1 10 11a.5.5 0 0 0-1 0z"/>
                  </svg>
                  Konsultasi Gratis via WhatsApp
                </a>
              </Magnet>
              <Magnet padding={50} magnetStrength={2}>
                <a
                  href="mailto:hello@webcraft.id"
                  className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[var(--text)] rounded-full border-2 border-[var(--border)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--glow)]"
                >
                  Email Kami
                </a>
              </Magnet>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  )
}
