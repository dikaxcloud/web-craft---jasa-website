"use client"

import { useState } from "react"
import FadeContent from "./FadeContent"

const faqs = [
  { q: "Berapa lama proses pembuatan website?", a: "Tergantung paket. Landing Page selesai 3-5 hari, Company Profile 5-7 hari, sedangkan website dengan AI biasanya 7-14 hari." },
  { q: "Apakah domain & hosting sudah termasuk?", a: "Ya, semua paket sudah termasuk domain .com gratis 1 tahun dan hosting. Untuk paket Starter gratis 3 bulan hosting, paket Business 6 bulan, dan AI Premium gratis 1 tahun." },
  { q: "Bisa request desain sesuai keinginan?", a: "Tentu! Kami akan diskusi dulu soal konsep, kamu bisa kasih referensi website yang kamu suka. Kita bikinkan yang terbaik." },
  { q: "Apakah websitenya bisa diakses di HP?", a: "100% responsif untuk semua perangkat — desktop, tablet, & HP. Semua website kami diuji di berbagai ukuran layar." },
  { q: "Ada garansi setelah website selesai?", a: "Ada! Paket Business garansi 30 hari, paket AI Premium garansi 60 hari. Gratis support & perbaikan bug." },
  { q: "Bagaimana cara order?", a: "Konsultasi dulu gratis, kita cocokkan paket, DP 50%, proses pengerjaan, revisi, lalu lunas & launch!" },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="py-20 md:py-24 relative" id="faq">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeContent>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-[var(--primary-light)] bg-[var(--glow)] px-4 py-1.5 rounded-full mb-3">
              FAQ
            </span>
            <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-tight mb-3 text-[var(--text)]">
              Pertanyaan Umum
            </h3>
            <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto">
              Yang sering ditanyakan sebelum order.
            </p>
          </div>
        </FadeContent>

        <div className="max-w-[720px] mx-auto">
          {faqs.map((f, i) => (
            <FadeContent key={i}>
              <div
                className={`border rounded-lg mb-3 overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "border-[var(--primary)]" : "border-[var(--border-card)] hover:border-[var(--primary)]"
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between gap-4 p-[1.125rem_1.25rem] bg-[var(--bg-card)] border-none text-[var(--text)] font-sans text-[0.9375rem] font-semibold cursor-pointer text-left hover:text-[var(--primary-light)] transition-all duration-300"
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span>{f.q}</span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={`shrink-0 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`}
                  >
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  className={`overflow-hidden transition-all duration-350 ${
                    openIndex === i ? "max-h-[300px]" : "max-h-0"
                  }`}
                  role="region"
                >
                  <p className="px-5 pb-[1.125rem] text-sm text-[var(--text-muted)] leading-relaxed">{f.a}</p>
                </div>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}
