"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function About() {
  const revealRef = useScrollReveal();

  return (
    <section id="about" className="py-28 lg:py-36 bg-[var(--color-bg)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={revealRef}
          className="reveal grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-center"
        >
          {/* Text - 3 cols */}
          <div className="lg:col-span-3">
            <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
              Hakkımızda
            </p>
            <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] mb-8 leading-tight">
              Sağlıklı Yaşamın
              <br />
              Nişantaşı&apos;ndaki Adresi
            </h2>
            <div className="space-y-6 text-[1.125rem] leading-[1.8] text-[var(--color-text-muted)]">
              <p>
                Teşvikiye&apos;nin zarif sokaklarında, Hüsrev Gerede Caddesi
                üzerinde yer alan stüdyomuz, pilates tutkusunu İstanbul&apos;un
                en seçkin semtine taşıyor. Her adımında kalite ve özenin
                hissedildiği mekanımızda, bedeninize ve ruhunuza yatırım
                yapmanız için ideal bir ortam sunuyoruz.
              </p>
              <p>
                Uzman eğitmen kadromuz, yılların deneyimini ve sürekli
                güncellenen bilgi birikimini her derse yansıtıyor. Kişiye özel
                programlarımızla, ister yeni başlayan olun ister ileri seviye,
                hedeflerinize uygun bir yol haritası çiziyoruz.
              </p>
              <p>
                Nişantaşı.fit olarak felsefemiz basit: hareketin gücüne
                inanıyoruz. Doğru teknik, doğru rehberlik ve motivasyonla
                herkesin potansiyelini keşfedebileceğine inanıyor, bu yolculukta
                yanınızda olmaktan gurur duyuyoruz.
              </p>
            </div>
          </div>

          {/* Decorative element - 2 cols */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="relative w-full max-w-[320px] aspect-square">
              {/* Overlapping shapes */}
              <div className="absolute inset-0 bg-[var(--color-surface)] rounded-3xl rotate-6" />
              <div className="absolute inset-0 bg-[var(--color-accent)]/10 rounded-3xl -rotate-3" />
              <div className="absolute inset-0 bg-white rounded-3xl shadow-sm flex flex-col items-center justify-center p-10">
                {/* Rating display */}
                <div className="font-[family-name:var(--font-playfair)] text-[5rem] font-bold text-[var(--color-primary)] leading-none mb-3">
                  4.0
                </div>
                {/* Stars */}
                <div className="flex gap-1.5 mb-4">
                  {[1, 2, 3, 4].map((i) => (
                    <svg
                      key={i}
                      className="w-6 h-6 text-[var(--color-accent)]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <svg
                    className="w-6 h-6 text-gray-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <p className="text-[var(--color-text-muted)] text-sm uppercase tracking-[0.1em]">
                  Google Değerlendirme
                </p>
                {/* Large decorative quote */}
                <div className="absolute top-6 right-8 font-[family-name:var(--font-playfair)] text-[6rem] leading-none text-[var(--color-accent)]/10">
                  &ldquo;
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
