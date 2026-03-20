import {
  LeafIcon,
  SparklesIcon,
  TruckIcon,
  ShieldCheckIcon,
  RecycleIcon,
} from "@/components/ui/Icons";
import { ReactNode } from "react";

interface Benefit {
  icon: ReactNode;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: <LeafIcon className="w-6 h-6" />,
    title: "100% Natural",
    description:
      "Pure soy & coconut wax with essential oil blends. No paraffin, no synthetic dyes, no harmful chemicals.",
  },
  {
    icon: <SparklesIcon className="w-6 h-6" />,
    title: "Hand-Poured",
    description:
      "Each candle is carefully hand-poured in small batches by our artisan team in Portland, Oregon.",
  },
  {
    icon: <TruckIcon className="w-6 h-6" />,
    title: "Free Shipping",
    description:
      "Complimentary standard delivery on every order over $75, with tracking from warehouse to doorstep.",
  },
  {
    icon: <ShieldCheckIcon className="w-6 h-6" />,
    title: "Satisfaction Guaranteed",
    description:
      "30-day hassle-free returns. If you don't love it, we'll make it right — no questions asked.",
  },
  {
    icon: <RecycleIcon className="w-6 h-6" />,
    title: "Sustainable Packaging",
    description:
      "Recyclable and compostable materials from box to vessel. Designed to be reused, not discarded.",
  },
];

export default function Benefits() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface-warm" aria-labelledby="benefits-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-500 mb-2">
            Why AURELÍA
          </p>
          <h2 id="benefits-heading" className="font-display text-2xl sm:text-3xl font-semibold text-brand-950">
            Crafted with intention
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center text-center px-4 py-6"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-100 flex items-center justify-center text-brand-700 mb-4">
                {benefit.icon}
              </div>
              <h3 className="text-sm font-semibold text-brand-950 mb-2">
                {benefit.title}
              </h3>
              <p className="text-xs text-brand-500 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
