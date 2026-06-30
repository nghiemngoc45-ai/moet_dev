import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind classes với clsx (tham khảo react/apps/core)
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
