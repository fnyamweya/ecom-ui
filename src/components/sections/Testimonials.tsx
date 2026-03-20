import { testimonials } from "@/data/testimonials";
import StarRating from "@/components/ui/StarRating";

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-500 mb-2">
            Reviews
          </p>
          <h2 id="testimonials-heading" className="font-display text-2xl sm:text-3xl font-semibold text-brand-950 mb-3">
            Loved by thousands
          </h2>
          <p className="text-sm text-brand-500">
            Join 2,400+ customers who&apos;ve made AURELÍA part of their daily ritual
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <blockquote
              key={t.id}
              className="bg-surface-warm rounded-xl p-6 flex flex-col"
            >
              <StarRating rating={t.rating} className="mb-3" />
              <p className="text-sm text-brand-700 leading-relaxed flex-1 mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <footer className="border-t border-brand-100 pt-4 mt-auto">
                <p className="text-sm font-semibold text-brand-950">
                  {t.name}
                </p>
                <p className="text-xs text-brand-400 mt-0.5">
                  {t.location}
                  {t.verified && (
                    <span className="ml-2 text-green-600 font-medium">
                      ✓ Verified
                    </span>
                  )}
                </p>
                <p className="text-xs text-brand-500 mt-1">
                  Purchased: {t.product}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
