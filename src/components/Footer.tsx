export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left — Brand */}
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl font-bold mb-4">
              Nişantaşı<span className="text-[var(--color-accent)]">.fit</span>
            </p>
            <p className="text-white/50 leading-relaxed text-sm">
              İstanbul Nişantaşı&apos;nın kalbinde, profesyonel pilates
              deneyimi ile sağlıklı yaşamın kapılarını aralıyoruz.
            </p>
          </div>

          {/* Center — Quick links */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] text-white/40 font-medium mb-6">
              Hızlı Bağlantılar
            </p>
            <nav className="flex flex-col gap-3">
              {[
                { label: "Ana Sayfa", href: "#hero" },
                { label: "Hakkımızda", href: "#about" },
                { label: "Hizmetler", href: "#services" },
                { label: "Yorumlar", href: "#reviews" },
                { label: "İletişim", href: "#contact" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-white/60 hover:text-[var(--color-accent)] transition-colors duration-300 text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Right — Contact */}
          <div>
            <p className="text-[0.8rem] uppercase tracking-[0.15em] text-white/40 font-medium mb-6">
              İletişim Bilgileri
            </p>
            <div className="space-y-4">
              <a
                href="tel:+905444153556"
                className="flex items-center gap-3 text-white/60 hover:text-[var(--color-accent)] transition-colors duration-300 text-sm"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
                +90 544 415 35 56
              </a>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <svg
                  className="w-4 h-4 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
                <span>
                  Teşvikiye, Hüsrev Gerede Cd. No:104 D:2,
                  <br />
                  34365 Şişli/İstanbul
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              &copy; 2026 Nişantaşı.fit Pilates Merkezi. Tüm hakları
              saklıdır.
            </p>
            <p className="text-white/20 text-xs">
              İstanbul, Türkiye
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
