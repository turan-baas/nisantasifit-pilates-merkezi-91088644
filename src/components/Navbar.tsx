"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımızda", href: "#about" },
  { label: "Hizmetler", href: "#services" },
  { label: "Yorumlar", href: "#reviews" },
  { label: "İletişim", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#hero"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
        >
          <span className={scrolled ? "text-[var(--color-primary)]" : "text-white"}>
            Nişantaşı
          </span>
          <span className="text-[var(--color-accent)]">.fit</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 inline-flex items-center rounded-full bg-[var(--color-accent)] px-7 py-2.5 text-[0.8rem] uppercase tracking-[0.15em] font-medium text-[var(--color-primary)] transition-all duration-300 hover:bg-[var(--color-accent-dark)] hover:shadow-lg hover:scale-[1.02]"
          >
            İletişim
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative z-50 w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menüyü aç"
        >
          <span
            className={`block h-[2px] w-6 transition-all duration-300 ${
              menuOpen
                ? "rotate-45 translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block h-[2px] w-6 transition-all duration-300 ${
              menuOpen
                ? "opacity-0"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block h-[2px] w-6 transition-all duration-300 ${
              menuOpen
                ? "-rotate-45 -translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-primary)]"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile fullscreen overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)]/95 backdrop-blur-md transition-all duration-500 lg:hidden flex flex-col items-center justify-center ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {menuOpen &&
            navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="menu-item-stagger text-white text-2xl font-[family-name:var(--font-playfair)] font-semibold tracking-wide hover:text-[var(--color-accent)] transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          {menuOpen && (
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="menu-item-stagger mt-4 inline-flex items-center rounded-full bg-[var(--color-accent)] px-10 py-4 text-sm uppercase tracking-[0.15em] font-medium text-[var(--color-primary)] transition-all duration-300 hover:bg-[var(--color-accent-dark)]"
            >
              İletişim
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
