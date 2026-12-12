import { clsx, type ClassValue } from "clsx";
import { PRODUCT_NAME, WHATSAPP_NUMBER } from "@/lib/constants";

/**
 * Combines conditional class names using clsx.
 */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

/**
 * Builds a WhatsApp chat URL from the centralized WHATSAPP_NUMBER constant.
 */
export function getWhatsAppUrl(
  message: string = `Hi, I would like to know more about ${PRODUCT_NAME}.`
): string {
  const sanitizedNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);

  if (!sanitizedNumber) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  }

  return `https://wa.me/${sanitizedNumber}?text=${encodedMessage}`;
}
