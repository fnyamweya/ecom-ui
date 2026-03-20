export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  product: string;
  verified: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah M.",
    location: "New York, NY",
    rating: 5,
    text: "The Noir Velvet candle completely transformed our living room. The scent is sophisticated without being overwhelming — my guests always ask about it. Worth every penny.",
    product: "Noir Velvet",
    verified: true,
  },
  {
    id: "t2",
    name: "James K.",
    location: "Austin, TX",
    rating: 5,
    text: "I've tried dozens of luxury candle brands. AURELÍA is genuinely different — the throw is incredible, the burn is clean, and each scent feels thoughtfully composed. Now a subscriber.",
    product: "Golden Hour",
    verified: true,
  },
  {
    id: "t3",
    name: "Emily R.",
    location: "Portland, OR",
    rating: 5,
    text: "Bought the Cashmere Mist as a housewarming gift and ended up ordering two more for myself. The packaging is beautiful and the scent lasts for weeks. Truly luxury.",
    product: "Cashmere Mist",
    verified: true,
  },
  {
    id: "t4",
    name: "David L.",
    location: "Chicago, IL",
    rating: 4,
    text: "Finally, a candle that actually delivers on its promises. Clean ingredients, stunning design, and the kind of scent complexity you'd expect at twice the price. Very impressed.",
    product: "Wild Botanica",
    verified: true,
  },
];
