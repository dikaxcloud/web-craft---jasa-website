"use client"

import FadeContent from "./FadeContent"
import StarBorder from "./StarBorder"

const plans = [
  {
    name: "Starter",
    price: "300k",
    original: "500k",
    desc: "Cocok untuk UMKM & personal brand",
    popular: false,
    features: [
      "1 Halaman Landing Page",
      "Hosting 3 Bulan GRATIS",
      "Domain .com 1 Tahun",
      "SSL Certificate",
      "Responsive Mobile & Desktop",
      "Form Kontak Aktif",
      "Optimasi SEO Dasar",
      "Revisi 2x",
    ],
  },
  {
    name: "Business",
    price: "750k",
    original: "1,2jt",
    desc: "Company profile lengkap + fitur canggih",
    popular: true,
    features: [
      "5 Halaman Website",
      "Hosting 6 Bulan GRATIS",
      "Domain .com 1 Tahun",
      "SSL Certificate",
      "Responsive Mobile & Desktop",
      "Integrasi Social Media",
      "Animasi & Efek Modern",
      "Optimasi SEO Lanjutan",
      "Form Kontak + Chat",
      "Revisi 3x",
      "Garansi 30 Hari",
    ],
  },
  {
    name: "AI Premium",
    price: "1,5jt",
    original: "2,5jt",
    desc: "Website super dengan kecerdasan buatan",
    popular: false,
    features: [
      "10 Halaman Website",
      "Hosting 1 Tahun GRATIS",
      "Domain .com 1 Tahun",
      "SSL Certificate",
      "Fitur AI Chatbot",
      "AI Auto-Response",
      "Dashboard Analitik",
      "Integrasi API",
      "Animasi 3D & Efek Premium",
      "Optimasi SEO Max",
      "Revisi 5x",
      "Garansi 60 Hari",
      "Support Prioritas 24/7",
    ],
  },
]

export default function Pricing() {
  return (
    <section className="py-20 md:py-24 relative" id="pricing">
      <div className="max-w-[1200px] mx-auto px-6">
        <FadeContent>
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold tracking-[0.1em] uppercase text-[var(--primary-light)] bg-[var(--glow)] px-4 py-1.5 rounded-full mb-3">
              Harga
            </span>
            <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] font-extrabold leading-tight mb-3 text-[var(--text)]">
              Paket Flexible &amp; Terjangkau
            </h3>
            <p className="text-[var(--text-muted)] text-[1.0625rem] max-w-[560px] mx-auto">
              Transparan tanpa biaya tersembunyi. Dapatkan website impianmu sekarang!
            </p>
          </div>
        </FadeContent>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {plans.map((p, i) => (
            <FadeContent key={i}>
              {p.popular ? (
                <StarBorder
                  as="div"
                  color="var(--primary)"
                  speed="4s"
                  className="w-full h-full"
                >
                  <article className="relative rounded-[var(--radius-card)] p-6 md:p-8 border border-transparent flex flex-col h-full bg-[linear-gradient(135deg,var(--glow-strong),transparent)]">
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap z-10">
                      Terpopuler
                    </span>
                    <div className="flex flex-col h-full">
                      <h4 className="text-xl font-extrabold mb-2 text-[var(--text)]">{p.name}</h4>
                      <p className="text-sm text-[var(--text-muted)] mb-5">{p.desc}</p>
                      <div className="flex flex-col gap-1 mb-6">
                        <span className="text-sm text-[var(--text-muted)] line-through">Rp{p.original}</span>
                        <span className="text-[2rem] font-black text-[var(--primary-light)]">
                          <span className="text-base font-semibold text-[var(--text-muted)] mr-1">Rp</span>
                          {p.price}
                        </span>
                      </div>

                      <ul className="flex-1 mb-6 space-y-0">
                        {p.features.map((f, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)] py-2 border-b border-[var(--border)]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                              <path d="M20 6 9 17l-5-5"/>
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <a
                        href="#contact"
                        className="block text-center w-full py-3 px-6 rounded-full font-semibold text-sm bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] text-white transition-all duration-300 hover:shadow-[0_8px_30px_var(--glow-strong)]"
                      >
                        Pilih Paket
                      </a>
                    </div>
                  </article>
                </StarBorder>
              ) : (
                <article className="relative rounded-[var(--radius-card)] p-6 md:p-8 border border-[var(--border-card)] bg-[var(--bg-card)] flex flex-col h-full shadow-[var(--card-shadow)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--card-shadow-hover)]">
                  <h4 className="text-xl font-extrabold mb-2 text-[var(--text)]">{p.name}</h4>
                  <p className="text-sm text-[var(--text-muted)] mb-5">{p.desc}</p>
                  <div className="flex flex-col gap-1 mb-6">
                    <span className="text-sm text-[var(--text-muted)] line-through">Rp{p.original}</span>
                    <span className="text-[2rem] font-black text-[var(--primary-light)]">
                      <span className="text-base font-semibold text-[var(--text-muted)] mr-1">Rp</span>
                      {p.price}
                    </span>
                  </div>

                  <ul className="flex-1 mb-6 space-y-0">
                    {p.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)] py-2 border-b border-[var(--border)]">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 mt-0.5">
                          <path d="M20 6 9 17l-5-5"/>
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="block text-center w-full py-3 px-6 rounded-full font-semibold text-sm border-2 border-[var(--border-card)] text-[var(--text)] transition-all duration-300 hover:border-[var(--primary)] hover:bg-[var(--glow)]"
                  >
                    Pilih Paket
                  </a>
                </article>
              )}
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}
