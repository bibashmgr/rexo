export type Settings = {
  templateId: string;
  fontFamily: string;
  fontSize: number;
  primaryColor: string;
  pageSize: "A4" | "Letter";
  sectionOrder: string[];
  visibleSections: string[];
};
