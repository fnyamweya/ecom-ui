import { footerNav, socialLinks } from "@/data/navigation";
import {
  InstagramIcon,
  FacebookIcon,
  PinterestIcon,
  TikTokIcon,
} from "@/components/ui/Icons";
import { ReactNode } from "react";

const socialIconMap: Record<string, ReactNode> = {
  instagram: <InstagramIcon className="w-5 h-5" />,
  facebook: <FacebookIcon className="w-5 h-5" />,
  pinterest: <PinterestIcon className="w-5 h-5" />,
  tiktok: <TikTokIcon className="w-5 h-5" />,
};

export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <span className="font-display text-2xl font-semibold tracking-tight">
              AURELÍA
            </span>
            <p className="text-sm text-brand-400 mt-4 leading-relaxed max-w-sm">
              Hand-poured luxury candles & home fragrances crafted from
              natural botanicals. Designed to elevate every room and every
              moment.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((link) => (
                <a
                  key={link.icon}
                  href={link.href}
                  className="w-9 h-9 rounded-lg bg-brand-900 hover:bg-brand-800 flex items-center justify-center text-brand-300 hover:text-white transition-colors"
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {socialIconMap[link.icon]}
                </a>
              ))}
            </div>
          </div>

          {/* Nav Columns */}
          {Object.values(footerNav).map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-white mb-4">
                {group.title}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-brand-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-brand-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-500">
            © 2026 AURELÍA. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-brand-500">
            <a href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="/accessibility" className="hover:text-white transition-colors">
              Accessibility
            </a>
          </div>
          {/* Payment icons */}
          <div className="flex gap-2 text-brand-500">
            {["Visa", "Mastercard", "Amex", "PayPal"].map((method) => (
              <span
                key={method}
                className="text-[10px] border border-brand-700 rounded px-2 py-1 font-medium"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
