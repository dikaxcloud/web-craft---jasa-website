"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "motion/react"
import FadeContent from "./FadeContent"

const projects = [
  {
    title: "MoneyKu",
    category: "AI Automation",
    img: "https://placehold.co/600x400/7c3aed/ffffff?text=MoneyKu",
    desc: "Catatan keuangan otomatis via Telegram — lacak pemasukan & pengeluaran dengan AI.",
    link: "https://moneyku-telegram.web.id/",
  },
  {
    title: "DarahKita",
    category: "Company Profile",
    img: "https://placehold.co/600x400/6366f1/ffffff?text=DarahKita",
    desc: "Website donor darah — project capstone Dicoding. Informasi stok darah & jadwal donor.",
    link: "https://darahkita.web.id/",
  },
  {
    title: "AI Agent Monitor",
    category: "AI Automation",
    img: "https://placehold.co/600x400/a855f7/ffffff?text=AI+Agent",
    desc: "AI agent monitoring server dengan koneksi Telegram bot untuk notifikasi real-time.",
    link: "https://dik-ai-agent.web.id/",
  },
  {
    title: "Custom Web App",
    category: "Custom Website",
    img: "https://placehold.co/600x400/a855f7/ffffff?text=Custom+Web",
    desc: "Aplikasi website custom — dari dashboard hingga sistem kompleks.",
    link: "#",
  },
  {
    title: "Landing Page Project",
    category: "Landing Page",
    img: "https://placehold.co/600x400/6366f1/ffffff?text=Landing+Page",
    desc: "Landing page konversi tinggi untuk berbagai produk & jasa UMKM.",
    link: "#",
  },
  {
    title: "Company Profile + AI",
    category: "Company Profile + AI",
    img: "https://placehold.co/600x400/7c3aed/ffffff?text=Company+AI",
    desc: "Website company profile + AI chatbot & auto-response system.",
    link: "#",
  },
]

const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 400 : -400,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -400 : 400,
    opacity: 0,
    scale: 0.9,
  }),
}

export default function Portfolio() {
  const [[page, dir], setPage] = useState([0, 0])
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const total = projects.length
  const index = ((page % total) + total) % total

  const goTo = (i: number) => {
    setPage(([prev]) => [i, i > prev ? 1 : -1])
    resetInterval()
  }

  const resetInterval = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      setPage(([prev]) => [prev + 1, 1])
    }, 4000)
  }

  useEffect(() => {
    resetInterval()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" id="portfolio">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeContent>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-[var(--primary-light)] bg-[var(--glow)] px-4 py-1.5 rounded-full mb-3">
              Portfolio
            </span>
            <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-tight mb-3 text-[var(--text)]">
              Beberapa Project Kami
            </h3>
            <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto">
              Yuk lihat project yang sudah kami buat.
            </p>
          </div>
        </FadeContent>

        {/* Carousel */}
        <div className="relative max-w-[520px] mx-auto">
          <div className="relative h-[360px] md:h-[420px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={index}
                custom={dir}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 },
                }}
                className="absolute w-full cursor-pointer"
              >
                <a
                  href={projects[index].link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <div className="rounded-[var(--radius-card)] overflow-hidden bg-[var(--bg-card)] border border-[var(--border-card)] shadow-[var(--card-shadow)] transition-all duration-300 group-hover:shadow-[var(--card-shadow-hover)] group-hover:border-[var(--primary)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-alt)]">
                      <img
                        src={projects[index].img}
                        alt={projects[index].title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.src = `https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(projects[index].title)}`
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/60 to-transparent" />
                      <span className="absolute top-4 left-4 bg-[var(--bg)]/80 backdrop-blur-md text-xs font-semibold px-3 py-1 rounded-full text-[var(--primary-light)]">
                        {projects[index].category}
                      </span>
                    </div>
                    <div className="p-6">
                      <h4 className="text-lg font-bold text-[var(--text)]">{projects[index].title}</h4>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-1">{projects[index].desc}</p>
                    </div>
                  </div>
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-10">
            {projects.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === index
                    ? "w-8 bg-gradient-to-r from-[var(--gradient-start)] to-[var(--gradient-end)]"
                    : "w-2 bg-[var(--border)] hover:bg-[var(--text-muted)]"
                }`}
                aria-label={`Project ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
