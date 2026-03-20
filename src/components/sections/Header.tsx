"use client";

import { useState, useEffect } from "react";
import { mainNav } from "@/data/navigation";
import {
  SearchIcon,
  UserIcon,
  HeartIcon,
  ShoppingBagIcon,
  MenuIcon,
  XIcon,
} from "@/components/ui/Icons";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-surface"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-brand-700 hover:text-brand-950 transition-colors cursor-pointer"
            aria-label="Open navigation menu"
          >
            <MenuIcon className="w-5 h-5" />
          </button>

          {/* Logo */}
          <a href="/" className="flex-shrink-0" aria-label="AURELÍA home">
            <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-brand-950">
              AURELÍA
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {mainNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-brand-600 hover:text-brand-950 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-brand-950 hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              className="p-2 text-brand-600 hover:text-brand-950 transition-colors cursor-pointer"
              aria-label="Search products"
            >
              <SearchIcon className="w-5 h-5" />
            </button>
            <button
              className="hidden sm:block p-2 text-brand-600 hover:text-brand-950 transition-colors cursor-pointer"
              aria-label="My account"
            >
              <UserIcon className="w-5 h-5" />
            </button>
            <button
              className="hidden sm:block p-2 text-brand-600 hover:text-brand-950 transition-colors cursor-pointer"
              aria-label="Wishlist"
            >
              <HeartIcon className="w-5 h-5" />
            </button>
            <button
              className="p-2 text-brand-600 hover:text-brand-950 transition-colors relative cursor-pointer"
              aria-label="Shopping bag, 2 items"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              <span className="absolute -top-0 -right-0 w-4 h-4 bg-brand-950 text-white text-[10px] font-semibold rounded-full flex items-center justify-center">
                2
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-2xl transform transition-transform duration-300 lg:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-brand-100">
          <span className="font-display text-xl font-semibold text-brand-950">
            AURELÍA
          </span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 -mr-2 text-brand-600 hover:text-brand-950 transition-colors cursor-pointer"
            aria-label="Close navigation menu"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>
        <nav className="px-4 py-6" aria-label="Mobile navigation">
          {mainNav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block py-3 text-base font-medium text-brand-700 hover:text-brand-950 border-b border-brand-50 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex items-center gap-4 mt-6 pt-4 border-t border-brand-100">
            <a href="/account" className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-950 transition-colors">
              <UserIcon className="w-4 h-4" /> Account
            </a>
            <a href="/wishlist" className="flex items-center gap-2 text-sm text-brand-600 hover:text-brand-950 transition-colors">
              <HeartIcon className="w-4 h-4" /> Wishlist
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
