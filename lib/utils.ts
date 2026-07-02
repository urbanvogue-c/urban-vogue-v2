import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Algerian Dinar formatting — no decimals, Arabic-Indic grouping via ar-DZ,
// with the "دج" (دينار جزائري) suffix per local convention.
export function formatPrice(amount: number) {
  const formatted = new Intl.NumberFormat("ar-DZ", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} دج`;
}
