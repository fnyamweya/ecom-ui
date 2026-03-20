export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: "Shop All", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Our Story", href: "/about" },
  { label: "Scent Club", href: "/subscribe" },
];

export const footerNav = {
  shop: {
    title: "Shop",
    links: [
      { label: "All Products", href: "/shop" },
      { label: "Signature Collection", href: "/collections/signature" },
      { label: "Luxe Collection", href: "/collections/luxe" },
      { label: "Gift Sets", href: "/gifts" },
      { label: "Scent Club", href: "/subscribe" },
    ],
  },
  help: {
    title: "Help",
    links: [
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Exchanges", href: "/returns" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
      { label: "Order Tracking", href: "/track" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Press", href: "/press" },
      { label: "Careers", href: "/careers" },
      { label: "Wholesale", href: "/wholesale" },
    ],
  },
};

export const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "Pinterest", href: "https://pinterest.com", icon: "pinterest" },
  { label: "TikTok", href: "https://tiktok.com", icon: "tiktok" },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
];
