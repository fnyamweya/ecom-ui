import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function PromoBanner() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-brand-950 text-white" aria-labelledby="promo-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-400 mb-3">
            Limited Time Offer
          </p>
          <h2 id="promo-heading" className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-4">
            Save 20% on your first order
          </h2>
          <p className="text-base text-brand-300 leading-relaxed mb-8 max-w-lg mx-auto">
            New to AURELÍA? Use code <span className="font-semibold text-white">WELCOME20</span> at
            checkout and discover why thousands have made the switch to
            truly premium home fragrance.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              className="bg-white text-brand-950 hover:bg-brand-100"
              size="lg"
            >
              Shop Now
              <ArrowRightIcon className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-brand-600 text-white hover:bg-brand-900"
            >
              Join Scent Club
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
