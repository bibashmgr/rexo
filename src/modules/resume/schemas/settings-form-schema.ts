import { z } from "zod";

import { FONT_SIZE_RANGE } from "../constants/settings-options";
import { SECTION_KEYS } from "../constants/editor-sections";

const sectionKey = z.nativeEnum(SECTION_KEYS);

export const settingsSchema = z.object({
  templateId: z.string(),
  fontFamily: z.string(),
  fontSize: z.number().min(FONT_SIZE_RANGE.min).max(FONT_SIZE_RANGE.max),
  primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a hex color like #1e3a8a"),
  pageSize: z.enum(["A4", "Letter"]),
  sectionOrder: z.array(sectionKey),
  visibleSections: z.array(sectionKey),
});
