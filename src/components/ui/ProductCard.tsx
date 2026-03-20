"use client";

import Image from "next/image";
import { Product } from "@/data/products";
import { StarIcon } from "./Icons";
import Button from "./Button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[5/6] overflow-hidden rounded-xl bg-brand-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 text-xs font-medium rounded-md ${
              product.badge === "Sale"
                ? "bg-red-600 text-white"
                : product.badge === "New"
                ? "bg-brand-950 text-white"
                : "bg-white/90 text-brand-950 backdrop-blur-sm"
            }`}
          >
            {product.badge}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button size="sm" className="w-full text-xs">
            Add to Cart
          </Button>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-1">
        <p className="text-xs text-brand-500 font-medium tracking-wide uppercase">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-brand-950 leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-brand-600 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="flex items-center gap-0.5" aria-label={`${product.rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
              <StarIcon
                key={i}
                filled={i < Math.round(product.rating)}
                className="w-3 h-3 text-amber-500"
              />
            ))}
          </div>
          <span className="text-xs text-brand-400">({product.reviewCount})</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-sm font-semibold text-brand-950">
            ${product.price}
          </span>
          {hasDiscount && (
            <span className="text-sm text-brand-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
