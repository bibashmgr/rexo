import { z } from "zod";

/** Accepts an empty string so optional fields can stay blank. */
export const optionalEmail = z
  .string()
  .trim()
  .email("Enter a valid email address")
  .or(z.literal(""));

export const optionalUrl = z
  .string()
  .trim()
  .url("Enter a full URL, starting with https://")
  .or(z.literal(""));

/** "YYYY-MM" from <input type="month">, or empty. */
export const monthString = z
  .string()
  .regex(/^(\d{4}-\d{2})?$/, "Use the format YYYY-MM");

export const requiredText = (label: string) => z.string().trim().min(1, `${label} is required`);

type DateRange = { startDate: string; endDate: string };

/** End date must not be before the start date, unless the item is ongoing. */
export function refineDateRange<T extends DateRange>(
  isOngoing: (value: T) => boolean,
): [(value: T) => boolean, { message: string; path: string[] }] {
  return [
    (value) =>
      isOngoing(value) || !value.startDate || !value.endDate || value.endDate >= value.startDate,
    { message: "End date can't be before the start date", path: ["endDate"] },
  ];
}
