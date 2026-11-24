import {
  AwardIcon,
  BrainIcon,
  BriefcaseBusinessIcon,
  CertificateIcon,
  FolderKanbanIcon,
  GraduationCapIcon,
  LanguagesIcon,
  UserIcon,
} from "@lucide/vue";
import type { Component } from "vue";

export const SECTION_KEYS = {
  PERSONAL: "personal",
  EDUCATION: "education",
  EXPERIENCE: "experience",
  PROJECTS: "projects",
  SKILL_GROUPS: "skillGroups",
  LANGUAGES: "languages",
  CERTIFICATIONS: "certifications",
  AWARDS: "awards",
} as const;

export type SectionKey = (typeof SECTION_KEYS)[keyof typeof SECTION_KEYS];

/** Every section except "personal" holds a list of items. */
export type ListSectionKey = Exclude<SectionKey, "personal">;

/** Non-section tabs shown in the sidebar footer. */
export type EditorTab = SectionKey | "templates" | "settings";

type EditorSection = {
  title: string;
  key: SectionKey;
  icon: Component;
};

export const editorSections: EditorSection[] = [
  { key: SECTION_KEYS.PERSONAL, title: "Personal", icon: UserIcon },
  { key: SECTION_KEYS.EDUCATION, title: "Education", icon: GraduationCapIcon },
  { key: SECTION_KEYS.EXPERIENCE, title: "Experience", icon: BriefcaseBusinessIcon },
  { key: SECTION_KEYS.PROJECTS, title: "Projects", icon: FolderKanbanIcon },
  { key: SECTION_KEYS.SKILL_GROUPS, title: "Skills", icon: BrainIcon },
  { key: SECTION_KEYS.LANGUAGES, title: "Languages", icon: LanguagesIcon },
  { key: SECTION_KEYS.CERTIFICATIONS, title: "Certifications", icon: CertificateIcon },
  { key: SECTION_KEYS.AWARDS, title: "Awards", icon: AwardIcon },
];

export const SECTION_TITLES: Record<SectionKey, string> = Object.fromEntries(
  editorSections.map((section) => [section.key, section.title]),
) as Record<SectionKey, string>;

export function isSectionKey(value: string): value is SectionKey {
  return editorSections.some((section) => section.key === value);
}
