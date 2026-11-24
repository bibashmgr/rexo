import type { SectionKey } from "../constants/editor-sections";

export type PageSize = "A4" | "Letter";

export type Settings = {
  templateId: string;
  fontFamily: string;
  fontSize: number;
  primaryColor: string;
  pageSize: PageSize;
  sectionOrder: SectionKey[];
  visibleSections: SectionKey[];
};
