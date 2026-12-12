/**
 * Central configuration and brand constants for Vairello.
 * Every component must import brand copy, product details, and external links
 * from this file — never hard-code URLs or contact details in components.
 */

export const BRAND_NAME = "Vairello";
export const TAGLINE = "Advanced Cleaning Solutions";
export const PRODUCT_NAME =
  "Vairello Multi Purpose Stain Removal Cleaning Spray, 200ml";
export const SLOGAN = "Pure Quality. Powerful Results.";
export const PRODUCT_VOLUME = "200ml";

// REPLACE with your live production domain before launch
export const SITE_URL = "https://REPLACE_ME.com";

// Marketplace & social links (replace placeholders before launch)
export const FLIPKART_LINK = "https://www.flipkart.com/REPLACE_ME";
export const MEESHO_LINK = "https://www.meesho.com/REPLACE_ME";
export const WHATSAPP_NUMBER = "REPLACE_ME"; // Country code + number without '+' (e.g. "919876543210")
export const INSTAGRAM_URL = "https://www.instagram.com/REPLACE_ME";

export const BRAND_COLORS = {
  brand900: "#0A2E5C",
  brand700: "#0F4380",
  brand500: "#2E8FD0",
  brand200: "#BFDDF3",
  brand50: "#E8F3FB",
  deepBlue: "#0F4380",
  brightBlue: "#2E8FD0",
  sky: "#E8F3FB",
  white: "#FFFFFF",
} as const;

export const SUPPORTED_SURFACES = [
  "Bathroom Tiles",
  "Basin",
  "Toilet",
  "Bathtub",
  "Taps",
  "Kitchen Platform",
  "Glass",
] as const;

export const IMAGE_PATHS = {
  bottles: "/images/vairello-bottles.png",
  logo: "/images/vairello-logo.png",
} as const;

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  decimals: number;
  label: string;
}

// REPLACE with real numbers
export const PRODUCT_STATS: StatItem[] = [
  {
    id: "customers",
    value: 1000,
    suffix: "+",
    decimals: 0,
    label: "Happy Customers",
  },
  {
    id: "rating",
    value: 4.5,
    suffix: "",
    decimals: 1,
    label: "Average Rating",
  },
  {
    id: "volume",
    value: 200,
    suffix: "ml",
    decimals: 0,
    label: "Handy Size",
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
}

// DUMMY DATA - replace with real customer reviews before going live
export const DUMMY_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    name: "Priya Sharma",
    city: "Pune",
    rating: 5,
    text: "Worked wonderfully on our bathroom tiles and tap handles. Left everything looking bright with almost no scrubbing.",
  },
  {
    id: "rev-2",
    name: "Rohan Mehta",
    city: "Ahmedabad",
    rating: 5,
    text: "Super handy 200ml bottle that fits right on the sink shelf. Clears daily toothpaste and water marks in seconds.",
  },
  {
    id: "rev-3",
    name: "Ananya Nair",
    city: "Kochi",
    rating: 5,
    text: "Love how easy the trigger spray is to use. Just spray, wait a minute, and wipe clean for a streak-free basin.",
  },
  {
    id: "rev-4",
    name: "Vikram Patel",
    city: "Surat",
    rating: 5,
    text: "One bottle covers our kitchen platform, glass, and bathroom fixtures. Clean look and zero mess.",
  },
  {
    id: "rev-5",
    name: "Sneha Kulkarni",
    city: "Bengaluru",
    rating: 5,
    text: "Helped lift stubborn hard-water rings around our bathtub and taps. Really impressed with the fresh finish.",
  },
  {
    id: "rev-6",
    name: "Arjun Verma",
    city: "Jaipur",
    rating: 5,
    text: "Compact, neat packaging and very effective on ceramic basins and tiles. Already ordered a second bottle.",
  },
  {
    id: "rev-7",
    name: "Meera Iyer",
    city: "Chennai",
    rating: 5,
    text: "Made our weekend bathroom cleanup so much faster. Chrome taps shine cleanly without water streaks.",
  },
  {
    id: "rev-8",
    name: "Kabir Malhotra",
    city: "Delhi",
    rating: 5,
    text: "Simple and reliable multi-purpose cleaner. Works neatly on both the kitchen counter and bathroom surfaces.",
  },
];
