"use client"

import { useEffect, useRef } from "react"

function StepReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("opacity-100", "translate-y-0")
          obs.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} className={`opacity-0 translate-y-10 transition-all duration-700 ${className}`}>
      {children}
    </div>
  )
}

const steps = [
  { num: "01", title: "Konsultasi", desc: "Diskusi kebutuhan & tujuan website kamu. Gratis & tanpa komitmen." },
  { num: "02", title: "Desain", desc: "Kita buat wireframe & desain UI yang sesuai brand & target audience." },
  { num: "03", title: "Development", desc: "Tahap coding dengan teknologi modern — React, Next.js, Tailwind." },
  { num: "04", title: "Review & Revisi", desc: "Kamu review, kita revisi sampai sesuai keinginan." },
  { num: "05", title: "Launch", desc: "Deploy ke hosting, domain aktif, website siap jalan!" },
  { num: "06", title: "Support", desc: "Garansi & dukungan penuh setelah website live. Kita dampingi." },
]

export default function Process() {
  return (
    <section className="py-20 md:py-24 relative" id="process">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-[var(--primary-light)] bg-[var(--glow)] px-4 py-1.5 rounded-full mb-3">
            Tahapan
          </span>
          <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-tight mb-3 text-[var(--text)]">
            Gampang &amp; Cepat
          </h3>
          <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto">
            Cuma 6 langkah dari konsultasi sampai website live.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <StepReveal key={i} className="text-center p-8">
              <span className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] rounded-full text-sm font-extrabold text-white mb-4">
                {s.num}
              </span>
              <h4 className="text-[1.0625rem] font-bold mb-2 text-[var(--text)]">{s.title}</h4>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{s.desc}</p>
            </StepReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
