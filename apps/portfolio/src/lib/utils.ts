import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Knows the site's own corner size (rounded-card) and text sizes (text-title,
// text-section), so an override replaces them instead of both being kept, and
// text-title is never mistaken for a colour
const twMerge = extendTailwindMerge({
  extend: { theme: { radius: ['card'], text: ['title', 'section'] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
