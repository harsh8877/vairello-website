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
