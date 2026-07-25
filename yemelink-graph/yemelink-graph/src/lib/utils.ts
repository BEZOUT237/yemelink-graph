import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTrustScore(score: number) {
  return Math.round(score * 10) / 10;
}

export function formatCurrency(amountUsd: number) {
  if (amountUsd >= 1_000_000) return `$${(amountUsd / 1_000_000).toFixed(1)}M`;
  if (amountUsd >= 1_000) return `$${(amountUsd / 1_000).toFixed(0)}K`;
  return `$${amountUsd}`;
}
