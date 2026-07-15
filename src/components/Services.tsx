"use client"

import FadeContent from "./FadeContent"
import SpotlightCard from "./SpotlightCard"

const services = [
  {
    icon: "🎨",
    title: "Landing Page",
    desc: "Halaman promosi produk/jasa yang konversi tinggi. Desain modern, responsif, & optimasi loading cepat.",
    price: "Mulai Rp300rb",
    highlight: false,
  },
  {
    icon: "🏢",
    title: "Company Profile",
    desc: "Website profil perusahaan profesional dengan halaman about, layanan, tim, & kontak lengkap.",
    price: "Mulai Rp500rb",
    highlight: false,
  },
  {
    icon: "🤖",
    title: "AI Automation",
    desc: "Integrasi AI canggih — chatbot, auto-respond, rekomendasi cerdas, & otomatisasi workflow bisnis.",
    price: "Mulai Rp750rb",
    highlight: false,
  },
  {
    icon: "💼",
    title: "Company Profile + AI",
    desc: "Website company profile lengkap dengan fitur AI untuk interaksi pelanggan yang lebih cerdas.",
    price: "Mulai Rp1,5jt",
    highlight: true,
  },
  {
    icon: "🛒",
    title: "E-Commerce",
    desc: "Toko online siap jualan dengan sistem pembayaran, manajemen produk, & dashboard lengkap.",
    price: "Mulai Rp1,5jt",
    highlight: false,
  },
  {
    icon: "⚡",
    title: "Custom Website",
    desc: "Website dengan fitur spesifik sesuai kebutuhan unik bisnis & startup kamu.",
    price: "Konsultasi",
    highlight: false,
  },
]

export default function Services() {
  return (
    <section className="py-20 md:py-24 relative" id="services">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeContent>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-[var(--primary-light)] bg-[var(--glow)] px-4 py-1.5 rounded-full mb-3">
              Layanan Kami
            </span>
            <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-tight mb-3 text-[var(--text)]">
              Solusi Website untuk Semua Kebutuhan
            </h3>
            <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto">
              Dari yang simpel sampai yang canggih dengan AI — semua bisa dibikin.
            </p>
          </div>
        </FadeContent>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <FadeContent key={i}>
              <SpotlightCard
                className={`p-6 md:p-8 rounded-[var(--radius-card)] transition-all duration-300 h-full shadow-[var(--card-shadow)] ${
                  s.highlight
                    ? "bg-[linear-gradient(135deg,var(--glow-strong),transparent)] border-2 border-[var(--primary)]"
                    : "bg-[var(--bg-card)] border border-[var(--border-card)] hover:border-[var(--primary)] hover:bg-[var(--bg-card-hover)] hover:shadow-[var(--card-shadow-hover)]"
                }`}
                spotlightColor={"rgba(124, 58, 237, 0.15)" as any}
              >
                <span className="text-3xl block mb-4">{s.icon}</span>
                <h4 className="text-lg font-bold mb-2 text-[var(--text)]">{s.title}</h4>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">{s.desc}</p>
                <span className="text-[0.9375rem] font-bold text-[var(--primary-light)]">{s.price}</span>
              </SpotlightCard>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}
