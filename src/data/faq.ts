export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "What are your candles made from?",
    answer:
      "All AURELÍA candles are hand-poured using 100% natural soy and coconut wax blended with premium essential oil and fragrance oil compositions. Our wicks are lead-free cotton braided for a clean, even burn. We never use paraffin, synthetic dyes, or harmful additives.",
  },
  {
    id: "faq-2",
    question: "How long do your candles burn?",
    answer:
      "Our standard 8 oz candles provide 45–55 hours of burn time. Our large 12 oz vessels offer 65–75 hours. For the best experience, trim the wick to ¼ inch before each lighting and allow the wax to pool fully across the surface on the first burn.",
  },
  {
    id: "faq-3",
    question: "Do you offer free shipping?",
    answer:
      "Yes — we offer complimentary standard shipping on all orders over $75 within the continental US. Orders under $75 ship for a flat rate of $5.95. Expedited and international shipping options are available at checkout.",
  },
  {
    id: "faq-4",
    question: "What is your return policy?",
    answer:
      "We want you to love every AURELÍA product. If you're not completely satisfied, you may return unused items in their original packaging within 30 days for a full refund. Lightly used candles (burned fewer than 3 times) may also be returned — just reach out to our team.",
  },
  {
    id: "faq-5",
    question: "Are your products vegan and cruelty-free?",
    answer:
      "Absolutely. Every AURELÍA product is 100% vegan, cruelty-free, and never tested on animals. We are also committed to sustainable sourcing and use recyclable or compostable packaging wherever possible.",
  },
  {
    id: "faq-6",
    question: "Can I subscribe for recurring deliveries?",
    answer:
      "Yes! Our Scent Club subscription lets you choose your favorite candle delivered every 4, 6, or 8 weeks at 15% off retail pricing. Subscribers also get early access to limited editions and exclusive seasonal releases. You can pause or cancel anytime.",
  },
];
