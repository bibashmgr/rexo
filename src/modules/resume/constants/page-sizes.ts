import type { PageSize } from "../types/settings";

/** Page dimensions in CSS px at 96 dpi. Heights keep the exact paper ratio. */
export const PAGE_SIZES: Record<PageSize, { width: number; height: number; jsPdfFormat: string }> =
  {
    A4: { width: 794, height: (794 * 297) / 210, jsPdfFormat: "a4" },
    Letter: { width: 816, height: 1056, jsPdfFormat: "letter" },
  };

/** Space kept free at the top and bottom of each page, in px. */
export const PAGE_MARGIN = 40;
