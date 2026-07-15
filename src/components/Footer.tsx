export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8 py-12">
          <div className="col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 text-lg font-extrabold mb-3 text-[var(--text)]">
              <svg width="28" height="28" viewBox="0 0 48 46" fill="none" aria-hidden="true">
                <path fill="var(--primary)" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
              </svg>
              <span>WebCraft</span>
            </div>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-[320px]">
              Solusi pembuatan website profesional dengan teknologi modern. Landing page, company profile, AI automation, &amp; custom website.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)] mb-4">Layanan</h4>
            <a href="#services" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">Landing Page</a>
            <a href="#services" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">Company Profile</a>
            <a href="#services" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">AI Automation</a>
            <a href="#services" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">E-Commerce</a>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)] mb-4">Navigasi</h4>
            <a href="#process" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">Tahapan</a>
            <a href="#portfolio" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">Portfolio</a>
            <a href="#pricing" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">Harga</a>
            <a href="#faq" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">FAQ</a>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.08em] text-[var(--text-muted)] mb-4">Kontak</h4>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">WhatsApp</a>
            <a href="mailto:hello@webcraft.id" className="block text-sm text-[var(--text-muted)] py-1.5 hover:text-[var(--primary-light)] transition-all duration-300">hello@webcraft.id</a>
            <span className="block text-sm text-[var(--text-muted)] py-1.5">Indonesia</span>
          </div>
        </div>

        <div className="border-t border-[var(--border)] py-5">
          <p className="text-xs text-[var(--text-muted)] text-center">
            &copy; {year} WebCraft. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
