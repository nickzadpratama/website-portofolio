import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Menggabungkan Tailwind CSS class names dengan dukungan conditional
 * dan penanganan konflik otomatis.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format tanggal dari "YYYY-MM" menjadi "Mon YYYY" (mis. "Nov 2026").
 * Jika null, kembalikan "Present".
 */
export function formatDate(date: string | null): string {
  if (!date) return "Present";

  const [year, month] = date.split("-");
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

