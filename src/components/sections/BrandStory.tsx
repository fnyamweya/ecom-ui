import Image from "next/image";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function BrandStory() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface-warm" aria-labelledby="story-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image composition */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1616401784845-180882ba9ba8?w=700&h=875&fit=crop&q=80"
                alt="Artisan carefully hand-pouring a luxury AURELÍA candle"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating stat */}
            <div className="absolute -bottom-4 -right-4 sm:bottom-8 sm:-right-6 bg-brand-950 text-white rounded-xl px-6 py-4 shadow-xl">
              <p className="text-2xl font-display font-semibold">12K+</p>
              <p className="text-xs text-brand-300 mt-0.5">Happy homes</p>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:py-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-500 mb-3">
              Our Story
            </p>
            <h2 id="story-heading" className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-brand-950 mb-6 leading-snug">
              Born from a love of{" "}
              <span className="italic font-normal">craft</span> and{" "}
              <span className="italic font-normal">scent</span>
            </h2>
            <div className="space-y-4 text-sm text-brand-600 leading-relaxed mb-8">
              <p>
                AURELÍA began in a small Portland studio with a simple idea:
                home fragrance should be an experience, not an afterthought.
                Every candle we create starts with a scent composition that
                tells a story — layered, nuanced, and made to transform your
                space.
              </p>
              <p>
                We source the finest natural waxes and botanicals, working
                directly with growers and fragrance houses to craft
                compositions you won't find anywhere else. No shortcuts,
                no synthetics — just pure, intentional craft.
              </p>
              <p>
                Today, AURELÍA candles are found in over 12,000 homes across
                the country, loved for their exceptional throw, clean burn,
                and the kind of quality you can feel the moment you open
                the box.
              </p>
            </div>
            <Button variant="outline" size="md">
              Learn More About Us
              <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
