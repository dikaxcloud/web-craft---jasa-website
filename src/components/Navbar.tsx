"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { useTheme } from "./ThemeProvider"

const navLinks = [
  { label: "Layanan", href: "#services" },
  { label: "Harga", href: "#pricing" },
  { label: "Tahapan", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 h-[70px] transition-all duration-300",
        scrolled && "bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border)]"
      )}
    >
      <nav className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between" aria-label="Navigasi utama">
        <a href="#" className="flex items-center gap-2 text-xl font-extrabold" aria-label="WebCraft Home">
          <svg width="28" height="28" viewBox="0 0 48 46" fill="none" aria-hidden="true">
            <path fill="var(--primary)" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
          </svg>
          <span>WebCraft</span>
        </a>

        <div className="flex items-center gap-1 md:gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            className="p-2 rounded-lg text-[var(--text-nav)] hover:text-[var(--text)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-300"
            aria-label={theme === "dark" ? "Mode terang" : "Mode gelap"}
          >
            {theme === "dark" ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex flex-col gap-[5px] bg-none border-none cursor-pointer p-1 z-[60]"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            <span className={cn("block w-6 h-[2px] bg-[var(--text)] rounded transition-all duration-300", open && "rotate-45 translate-y-[7px]")} />
            <span className={cn("block w-6 h-[2px] bg-[var(--text)] rounded transition-all duration-300", open && "opacity-0")} />
            <span className={cn("block w-6 h-[2px] bg-[var(--text)] rounded transition-all duration-300", open && "-rotate-45 translate-y-[-7px]")} />
          </button>
        </div>

        {/* Desktop menu */}
        <ul
          className={cn(
            "md:flex md:items-center md:gap-1",
            "fixed md:static top-0 right-[-100%] md:right-auto w-[280px] md:w-auto h-screen md:h-auto",
            "bg-[var(--bg-alt)] md:bg-transparent flex-col md:flex-row",
            "pt-[calc(70px+1rem)] md:pt-0 px-6 md:px-0",
            "border-l md:border-l-0 border-[var(--border)]",
            "transition-all duration-350 overflow-y-auto",
            open && "right-0"
          )}
        >
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block md:inline-block px-3.5 py-2 md:py-2 md:px-3.5 text-sm font-medium text-[var(--text-nav)] rounded-lg hover:text-[var(--text)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="block md:inline-block px-3.5 py-2.5 md:py-2 md:px-5 mt-3 md:mt-0 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-[var(--gradient-start)] via-[var(--gradient-mid)] to-[var(--gradient-end)] hover:shadow-[0_4px_20px_var(--glow-strong)] transition-all duration-300 text-center w-full md:w-auto"
            >
              Hubungi Kami
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
