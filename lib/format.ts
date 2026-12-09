import { format, parseISO } from "date-fns";

// Shared date formatting for consistency across the site
export function formatDate(dateString: string, formatStr = "MMM d, yyyy"): string {
  try {
    return format(parseISO(dateString), formatStr);
  } catch {
    return dateString;
  }
}

// Shared date sorting comparator (newest first)
export function sortByDateDesc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// Shared slug helpers for encoding/decoding
export function tagHref(tag: string): string {
  return `/blog/tags/${encodeURIComponent(tag.toLowerCase())}`;
}

export function categoryHref(category: string): string {
  return `/blog/categories/${encodeURIComponent(category.toLowerCase())}`;
}