"use client";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[var(--color-primary)]"
    >
      {/* Background geometric composition */}
      <div className="absolute inset-0">
        {/* Gradient mesh base */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2D2D2D] to-[#3a3a3a]" />

        {/* Large accent circle - top right */}
        <div
          className="animate-float-slow absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full opacity-[0.08]"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
          }}
        />

        {/* Flowing accent arc - bottom left */}
        <div
          className="animate-float absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06]"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent) 0%, transparent 60%)",
          }}
        />

        {/* Diagonal accent line */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div
            className="absolute top-[20%] left-[60%] w-[1px] h-[300px] rotate-[30deg] opacity-20"
            style={{ background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)" }}
          />
          <div
            className="absolute top-[40%] left-[70%] w-[1px] h-[200px] rotate-[30deg] opacity-15"
            style={{ background: "linear-gradient(to bottom, transparent, var(--color-accent), transparent)" }}
          />
        </div>

        {/* Dot grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #ffffff 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />

        {/* Floating geometric shapes */}
        <div className="animate-float absolute top-[15%] left-[10%] w-20 h-20 border border-[var(--color-accent)]/20 rotate-45" />
        <div className="animate-float-slow absolute bottom-[25%] right-[15%] w-32 h-32 border border-white/10 rounded-full" />
        <div className="animate-float absolute top-[60%] left-[75%] w-16 h-16 border border-[var(--color-accent)]/15 rotate-12" />
        <div className="animate-float-slow absolute top-[30%] left-[45%] w-3 h-3 bg-[var(--color-accent)]/30 rounded-full" />
        <div className="animate-float absolute top-[70%] left-[20%] w-2 h-2 bg-[var(--color-accent)]/20 rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Small label */}
        <p className="animate-fade-in-up text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.25em] font-medium mb-8">
          Nişantaşı, İstanbul
        </p>

        {/* Main heading */}
        <h1 className="animate-fade-in-up-delay-1 font-[family-name:var(--font-playfair)] text-[2.75rem] md:text-[4rem] lg:text-[5rem] font-bold text-white leading-[1.05] tracking-[-0.03em] mb-8">
          Bedeninizi
          <br />
          <span className="text-[var(--color-accent)]">Dönüştürün</span>
        </h1>

        {/* Tagline */}
        <p className="animate-fade-in-up-delay-2 max-w-xl mx-auto text-white/60 text-lg md:text-xl font-[family-name:var(--font-inter)] leading-relaxed mb-12">
          Nişantaşı&apos;nın kalbinde, uzman eğitmenler eşliğinde pilates
          deneyimiyle kendinizi yeniden keşfedin.
        </p>

        {/* CTA */}
        <div className="animate-fade-in-up-delay-3">
          <a
            href="#services"
            className="inline-flex items-center rounded-full bg-[var(--color-accent)] px-10 py-4 text-sm uppercase tracking-[0.15em] font-medium text-[var(--color-primary)] transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:brightness-110"
          >
            Hizmetlerimiz
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-in-up-delay-3">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
