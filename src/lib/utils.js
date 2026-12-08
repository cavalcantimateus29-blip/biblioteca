import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Junta classes CSS condicionais e resolve conflitos do Tailwind.
 * @param {...(string|boolean|undefined|null)} inputs - classes a combinar
 * @returns {string} classes finais sem conflito
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
