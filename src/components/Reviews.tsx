"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

const reviews = [
  {
    text: "Reformer pilates derslerine başladığımdan beri kendimi çok daha enerjik ve güçlü hissediyorum. Eğitmenler son derece ilgili ve profesyonel. Nişantaşı'nda böyle bir stüdyo bulmak gerçekten şans.",
    name: "Elif Karaca",
    label: "Google Yorumu",
  },
  {
    text: "İş yoğunluğundan kaynaklanan bel ve sırt ağrılarım için başladım. Birkaç hafta içinde belirgin bir fark hissettim. Stüdyonun atmosferi çok huzurlu ve hijyen konusunda çok titizler.",
    name: "Mehmet Yılmaz",
    label: "Google Yorumu",
  },
  {
    text: "Hamilelik dönemimde özel ders aldım ve hem fiziksel hem de ruhsal olarak çok faydasını gördüm. Eğitmenim her hareketimi dikkatle takip etti. Kesinlikle tavsiye ederim.",
    name: "Ayşe Demir",
    label: "Google Yorumu",
  },
];

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-4 h-4 text-[var(--color-accent)]"}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Reviews() {
  const headingRef = useScrollReveal();

  return (
    <section id="reviews" className="py-28 lg:py-36 bg-[var(--color-surface)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headingRef} className="reveal text-center mb-20">
          <p className="text-[var(--color-accent)] text-[0.8rem] uppercase tracking-[0.15em] font-medium mb-4">
            Yorumlar
          </p>
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="font-[family-name:var(--font-playfair)] text-[4rem] md:text-[6rem] font-bold text-[var(--color-primary)] leading-none">
              4
            </span>
            <div className="flex flex-col items-start">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <StarIcon
                    key={i}
                    className="w-6 h-6 text-[var(--color-accent)]"
                  />
                ))}
                <svg
                  className="w-6 h-6 text-gray-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <p className="text-[var(--color-text-muted)] text-sm mt-1">
                Google Değerlendirme
              </p>
            </div>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-[2rem] md:text-[2.75rem] font-semibold tracking-[-0.02em] text-[var(--color-text)] leading-tight">
            Müşterilerimiz Ne Diyor?
          </h2>
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ReviewCard key={review.name} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  review,
  index,
}: {
  review: (typeof reviews)[number];
  index: number;
}) {
  const cardRef = useScrollReveal();

  return (
    <div
      ref={cardRef}
      className={`reveal reveal-delay-${index + 1} relative bg-white rounded-2xl shadow-sm p-8 lg:p-10`}
    >
      {/* Decorative quote */}
      <div className="absolute top-4 right-6 font-[family-name:var(--font-playfair)] text-[5rem] leading-none text-[var(--color-accent)]/20 select-none">
        &ldquo;
      </div>

      {/* Review text */}
      <p className="relative z-10 text-[var(--color-text-muted)] italic leading-relaxed mb-6">
        &ldquo;{review.text}&rdquo;
      </p>

      {/* Reviewer */}
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-[var(--color-text)] text-sm">
            {review.name}
          </p>
          <p className="text-[var(--color-text-muted)] text-xs mt-0.5">
            {review.label}
          </p>
        </div>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((i) => (
            <StarIcon key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
