export type IconKey =
  | "sparkle"
  | "bathroom"
  | "kitchen"
  | "sofa"
  | "tank"
  | "pest";

export type Service = {
  id: string;
  name: string;
  categorySlug: string;
  icon: IconKey;
  rating: number;
  reviews: number; // raw count, formatted at render time
  price: number;
  mrp?: number; // present when discounted
  unit: string; // e.g. "per visit", "2BHK", "per seat"
};

export type Category = {
  slug: string;
  label: string;
  icon: IconKey;
};

export const categories: Category[] = [
  { slug: "deep-cleaning", label: "Deep Cleaning", icon: "sparkle" },
  { slug: "bathroom-kitchen", label: "Bathroom & Kitchen", icon: "bathroom" },
  { slug: "sofa-carpet", label: "Sofa & Carpet", icon: "sofa" },
  { slug: "water-tank", label: "Water Tank", icon: "tank" },
  { slug: "pest-control", label: "Pest Control", icon: "pest" },
];

export const services: Service[] = [
  {
    id: "deep-2bhk",
    name: "Full home deep clean — 2BHK",
    categorySlug: "deep-cleaning",
    icon: "sparkle",
    rating: 4.8,
    reviews: 6400,
    price: 1499,
    mrp: 1799,
    unit: "2BHK",
  },
  {
    id: "deep-3bhk",
    name: "Full home deep clean — 3BHK",
    categorySlug: "deep-cleaning",
    icon: "sparkle",
    rating: 4.8,
    reviews: 4100,
    price: 1999,
    mrp: 2399,
    unit: "3BHK",
  },
  {
    id: "kitchen-deep",
    name: "Kitchen deep clean",
    categorySlug: "deep-cleaning",
    icon: "kitchen",
    rating: 4.79,
    reviews: 2200,
    price: 599,
    unit: "per kitchen",
  },
  {
    id: "bath-2",
    name: "Intense cleaning (2 bathrooms)",
    categorySlug: "bathroom-kitchen",
    icon: "bathroom",
    rating: 4.8,
    reviews: 9800,
    price: 399,
    mrp: 479,
    unit: "2 bathrooms",
  },
  {
    id: "bath-3",
    name: "Intense cleaning (3 bathrooms)",
    categorySlug: "bathroom-kitchen",
    icon: "bathroom",
    rating: 4.8,
    reviews: 5300,
    price: 549,
    mrp: 649,
    unit: "3 bathrooms",
  },
  {
    id: "tap-descale",
    name: "Tile & tap descaling",
    categorySlug: "bathroom-kitchen",
    icon: "bathroom",
    rating: 4.74,
    reviews: 1800,
    price: 299,
    unit: "per bathroom",
  },
  {
    id: "sofa-3seat",
    name: "Sofa cleaning (3-seater)",
    categorySlug: "sofa-carpet",
    icon: "sofa",
    rating: 4.82,
    reviews: 3100,
    price: 399,
    unit: "per sofa",
  },
  {
    id: "mattress",
    name: "Mattress cleaning",
    categorySlug: "sofa-carpet",
    icon: "sofa",
    rating: 4.84,
    reviews: 2600,
    price: 349,
    unit: "per mattress",
  },
  {
    id: "carpet",
    name: "Carpet cleaning",
    categorySlug: "sofa-carpet",
    icon: "sofa",
    rating: 4.79,
    reviews: 1900,
    price: 349,
    unit: "per carpet",
  },
  {
    id: "tank-overhead",
    name: "Overhead water tank clean",
    categorySlug: "water-tank",
    icon: "tank",
    rating: 4.77,
    reviews: 1400,
    price: 499,
    unit: "per tank",
  },
  {
    id: "tank-underground",
    name: "Underground tank clean",
    categorySlug: "water-tank",
    icon: "tank",
    rating: 4.75,
    reviews: 900,
    price: 899,
    unit: "per tank",
  },
  {
    id: "pest-general",
    name: "General pest control",
    categorySlug: "pest-control",
    icon: "pest",
    rating: 4.7,
    reviews: 700,
    price: 799,
    unit: "1BHK/2BHK",
  },
];

export const mostBookedIds = [
  "deep-2bhk",
  "bath-2",
  "sofa-3seat",
  "kitchen-deep",
  "bath-3",
  "tank-overhead",
];

export const areasServed = [
  "Vaishali Nagar",
  "Mansarovar",
  "Malviya Nagar",
  "C-Scheme",
  "Jagatpura",
  "Raja Park",
  "Jhotwara",
];

export type Testimonial = {
  name: string;
  area: string;
  rating: number;
  quote: string;
  initials: string;
  color: "indigo" | "mint" | "marigold";
};

export const testimonials: Testimonial[] = [
  {
    name: "Riya Sharma",
    area: "Vaishali Nagar",
    rating: 5,
    quote:
      "Quoted price on the site, paid the exact same amount after. First time that's happened with a cleaning service here.",
    initials: "RS",
    color: "indigo",
  },
  {
    name: "Ankit Kothari",
    area: "Mansarovar",
    rating: 5,
    quote:
      "Booked the water tank cleaning on a Sunday morning, professional was at our gate by 10. Clean, quick, no mess left behind.",
    initials: "AK",
    color: "mint",
  },
  {
    name: "Priya Jain",
    area: "Malviya Nagar",
    rating: 4,
    quote:
      "Sofa cleaning made our old 5-seater look new again. Would've liked a bit more notice before arrival, otherwise great.",
    initials: "PJ",
    color: "marigold",
  },
];

export function formatReviews(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  return `${n}`;
}
