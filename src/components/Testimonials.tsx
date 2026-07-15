"use client"

import { useState, useEffect, useRef } from "react"
import ShinyText from "./ShinyText"

const testimonials = [
  {
    name: "Rina Amelia",
    role: "Owner Laundry Express",
    text: "Website landing page-nya keren banget! Pesanan naik 40% dalam sebulan. Proses cepet & revisi nggak ribet.",
    rating: 5,
  },
  {
    name: "Bambang Sutejo",
    role: "Direktur Klinik Sehat",
    text: "Company profile + AI chatbot-nya sangat membantu pasien. Fitur appointment auto-response bekerja sempurna.",
    rating: 5,
  },
  {
    name: "Dian Permata",
    role: "Founder StartupHub",
    text: "Landing page investor dibuat profesional & modern. Banyak investor terkesan dengan tampilan website kami.",
    rating: 5,
  },
  {
    name: "Fajar Riansyah",
    role: "Owner Smart Cafe",
    text: "AI recommendation menu-nya jadi favorit pengunjung! Sistem ordering jadi lebih efisien. Recommended banget!",
    rating: 5,
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startInterval = () => {
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length)
    }, 4000)
  }

  useEffect(() => {
    startInterval()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const goTo = (i: number) => {
    setCurrent(i)
    if (intervalRef.current) clearInterval(intervalRef.current)
    startInterval()
  }

  return (
    <section className="py-20 md:py-24 relative" id="testimonials">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-[var(--primary-light)] bg-[var(--glow)] px-4 py-1.5 rounded-full mb-3">
            Testimoni
          </span>
          <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-tight mb-3 text-[var(--text)]">
            Apa Kata Klien?
          </h3>
          <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto">
            Mereka sudah merasakan manfaat website dari kami.
          </p>
        </div>

        {/* Custom Carousel */}
        <div className="max-w-[640px] mx-auto relative">
          <div className="overflow-hidden rounded-[var(--radius-card)]">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((t, i) => (
                <div key={i} className="min-w-full px-2">
                  <article className="bg-[var(--bg-card)] border border-[var(--border-card)] rounded-[var(--radius-card)] p-7 shadow-[var(--card-shadow)] transition-all duration-300 hover:shadow-[var(--card-shadow-hover)]">
                    <div className="flex gap-0.5 mb-4" aria-label={`${t.rating} dari 5 bintang`}>
                      {Array.from({ length: t.rating }, (_, j) => (
                        <svg key={j} width="18" height="18" viewBox="0 0 24 24" fill="#f59e0b" stroke="#f59e0b" strokeWidth="2">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                        </svg>
                      ))}
                    </div>
                    <p className="text-[0.9375rem] text-[var(--text)] leading-relaxed mb-5 italic">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] flex items-center justify-center font-bold text-sm text-white shrink-0">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm text-[var(--text)]">{t.name}</div>
                        <div className="text-xs text-[var(--text-muted)]">{t.role}</div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)] w-6"
                    : "bg-[var(--border)] hover:bg-[var(--text-muted)]"
                }`}
                aria-label={`Testimoni ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
