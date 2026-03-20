import Image from "next/image";
import Button from "@/components/ui/Button";
import { ArrowRightIcon, TruckIcon, LeafIcon } from "@/components/ui/Icons";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[540px] lg:min-h-[620px] py-12 lg:py-0">
          {/* Copy */}
          <div className="max-w-lg">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-500 mb-4">
              Spring Collection 2026
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] text-brand-950 mb-5">
              Scents that{" "}
              <span className="italic font-normal">transform</span>{" "}
              your space
            </h1>
            <p className="text-base sm:text-lg text-brand-600 leading-relaxed mb-8 max-w-md">
              Hand-poured luxury candles crafted from natural botanicals.
              Each fragrance is a story — designed to elevate every room
              and every moment.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Button size="lg">
                Shop the Collection
                <ArrowRightIcon className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg">
                Our Story
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 text-xs text-brand-500">
              <span className="flex items-center gap-1.5">
                <TruckIcon className="w-4 h-4" />
                Free shipping over $75
              </span>
              <span className="flex items-center gap-1.5">
                <LeafIcon className="w-4 h-4" />
                100% natural ingredients
              </span>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1602607616910-2fb77309c1c1?w=800&h=1000&fit=crop&q=85"
              alt="AURELÍA luxury candle in a minimal, sunlit interior setting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            {/* Floating badge */}
            <div className="absolute bottom-6 left-6 right-6 sm:left-auto sm:right-6 sm:bottom-8 bg-white/90 backdrop-blur-md rounded-xl px-5 py-4 shadow-lg max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-lg">★</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-950">
                    4.9 out of 5 stars
                  </p>
                  <p className="text-xs text-brand-500">
                    Based on 2,400+ reviews
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
