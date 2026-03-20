import { curatedCollection } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";
import Button from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function CuratedCollection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-surface" aria-labelledby="curated-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-500 mb-2">
              Curated for you
            </p>
            <h2 id="curated-heading" className="font-display text-2xl sm:text-3xl font-semibold text-brand-950">
              Discover Something New
            </h2>
          </div>
          <Button variant="ghost" size="sm">
            Browse All
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {curatedCollection.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
