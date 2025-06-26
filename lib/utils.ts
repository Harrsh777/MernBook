import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Formats a number as currency, defaulting to whole Indian rupees.
 */
export function formatCurrency(amount: number, currency = "INR", locale = "en-IN") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount)
}

/**
 * Formats a date-like value, returning an empty string for invalid input.
 */
export function formatDate(
  value: string | number | Date,
  locale = "en-IN",
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }
) {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat(locale, options).format(date)
}

/**
 * Restricts a number to the inclusive range [min, max].
 */
export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

/**
 * Shortens text to at most maxLength characters, ending with suffix when cut.
 */
export function truncate(text: string, maxLength: number, suffix = "…") {
  if (maxLength < 0 || text.length <= maxLength) return text
  return text.slice(0, Math.max(0, maxLength - suffix.length)).trimEnd() + suffix
}

/**
 * Converts text to a lowercase, hyphen-separated URL slug.
 */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

/**
 * Resolves after the given number of milliseconds.
 */
export function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

/**
 * Uppercases the first character of a string.
 */
export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Returns the singular form when count is 1, otherwise the plural form.
 */
export function pluralize(count: number, singular: string, plural = `${singular}s`) {
  return count === 1 ? singular : plural
}

/**
 * Returns the items with duplicates removed, keeping first occurrences.
 */
export function unique<T>(items: readonly T[]): T[] {
  return Array.from(new Set(items))
}

/**
 * Builds up to max uppercase initials from a full name.
 */
export function initials(name: string, max = 2) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, max)
    .map((part) => part[0].toUpperCase())
    .join("")
}

/**
 * Groups items into an object keyed by the value returned from getKey.
 */
export function groupBy<T, K extends string | number>(items: readonly T[], getKey: (item: T) => K) {
  return items.reduce((acc, item) => {
    const key = getKey(item)
    ;(acc[key] ||= []).push(item)
    return acc
  }, {} as Record<K, T[]>)
}
