"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const revealRef = useScrollReveal();

  return (
    <section id="contact" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={revealRef}
          className="reveal grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20"
        >
          {/* Left — Contact info + form */}
          <div>
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
              İletişim
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] mb-10 leading-tight">
              Bizimle İletişime
              <br />
              Geçin
            </h2>

            {/* Contact details */}
            <div className="space-y-6 mb-12">
              {/* Phone */}
              <a
                href="tel:+905444153556"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--color-surface)] flex items-center justify-center transition-colors duration-300 group-hover:bg-[var(--color-accent)]/10">
                  <svg
                    className="w-5 h-5 text-[var(--color-accent)]"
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
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Telefon
                  </p>
                  <p className="font-medium text-[var(--color-text)] group-hover:text-[var(--color-accent)] transition-colors duration-300">
                    +90 544 415 35 56
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-surface)] flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5 text-[var(--color-accent)]"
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
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    Adres
                  </p>
                  <p className="font-medium text-[var(--color-text)]">
                    Teşvikiye, Hüsrev Gerede Cd. No:104 D:2,
                    <br />
                    34365 Şişli/İstanbul
                  </p>
                </div>
              </div>

              {/* Google Maps button */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Teşvikiye+Hüsrev+Gerede+Cd+No+104+D+2+Şişli+İstanbul"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--color-accent)] px-6 py-3 text-sm font-medium text-[var(--color-accent)] transition-all duration-300 hover:bg-[var(--color-accent)] hover:text-[var(--color-primary)]"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                  />
                </svg>
                Google Maps&apos;te Aç
              </a>
            </div>

            {/* Contact form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-5"
            >
              <div>
                <input
                  type="text"
                  placeholder="Adınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all duration-300 focus:border-[var(--color-accent)]"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="E-posta Adresiniz"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all duration-300 focus:border-[var(--color-accent)]"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  placeholder="Mesajınız"
                  className="w-full px-5 py-3.5 rounded-xl border border-neutral-200 bg-white text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] transition-all duration-300 focus:border-[var(--color-accent)] resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-[var(--color-accent)] px-8 py-4 text-sm uppercase tracking-[0.15em] font-medium text-[var(--color-primary)] transition-all duration-300 hover:bg-[var(--color-accent-dark)] hover:shadow-lg"
              >
                Mesaj Gönder
              </button>
            </form>
          </div>

          {/* Right — Map placeholder */}
          <div className="flex items-stretch">
            <div className="relative w-full rounded-2xl overflow-hidden border-2 border-[var(--color-primary)]/10 bg-[var(--color-primary)] min-h-[400px] lg:min-h-0">
              {/* Map styling */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#2D2D2D] to-[#1a1a1a]">
                {/* Grid lines */}
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />

                {/* Map pin illustration */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Pulse ring */}
                    <div className="absolute inset-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-[var(--color-accent)]/20 animate-ping" />
                    {/* Pin */}
                    <svg
                      className="w-16 h-16 text-[var(--color-accent)] relative z-10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                </div>

                {/* Accent circle decorations */}
                <div className="absolute top-10 right-10 w-24 h-24 rounded-full border border-white/5" />
                <div className="absolute bottom-20 left-10 w-16 h-16 rounded-full border border-[var(--color-accent)]/10" />
              </div>

              {/* Info overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--color-primary)] to-transparent pt-16 pb-6 px-6">
                <p className="font-[family-name:var(--font-playfair)] text-white text-lg font-semibold">
                  Nişantaşı.fit Pilates Merkezi
                </p>
                <p className="text-white/50 text-sm mt-1">
                  Teşvikiye, Hüsrev Gerede Cd. No:104 D:2
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
