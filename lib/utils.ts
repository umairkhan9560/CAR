import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatIndianPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatKm(km: number): string {
  return `${km.toLocaleString("en-IN")} km`;
}

export function calculateEMI(
  price: number,
  downPaymentRatio = 0.2,
  ratePerYear = 0.12,
  tenureMonths = 60
): number {
  const principal = price * (1 - downPaymentRatio);
  const ratePerMonth = ratePerYear / 12;
  const emi =
    (principal * ratePerMonth * Math.pow(1 + ratePerMonth, tenureMonths)) /
    (Math.pow(1 + ratePerMonth, tenureMonths) - 1);
  return Math.round(emi);
}

export function maskPhone(phone: string): string {
  if (phone.length < 6) return phone;
  return phone.slice(0, 6) + "XXXX";
}

export function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  const intervals: [number, string][] = [
    [31536000, "year"],
    [2592000, "month"],
    [86400, "day"],
    [3600, "hour"],
    [60, "minute"],
  ];
  for (const [secs, label] of intervals) {
    const count = Math.floor(seconds / secs);
    if (count >= 1) return `${count} ${label}${count > 1 ? "s" : ""} ago`;
  }
  return "just now";
}
