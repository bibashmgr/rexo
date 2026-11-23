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

// const editorSection = {
//   PERSONAL: "personal",
//   EDUCATION: "education",
//   EXPERIENCE: "experience",
//   PROJECTS: "projects",
//   SKILLGROUPS: "skillGroups",
//   LANGUAGES: "languages",
//   CERTIFICATIONS: "certifications",
//   AWARDS: "awards",
// };

type EditorSection = {
  title: string;
  key: string;
  icon: Component;
};

export const editorSections: EditorSection[] = [
  {
    key: "personal",
    title: "Personal",
    icon: UserIcon,
  },
  {
    key: "education",
    title: "Education",
    icon: GraduationCapIcon,
  },
  {
    key: "experience",
    title: "Experience",
    icon: BriefcaseBusinessIcon,
  },
  {
    key: "projects",
    title: "Projects",
    icon: FolderKanbanIcon,
  },
  {
    key: "skillGroups",
    title: "Skills",
    icon: BrainIcon,
  },
  {
    key: "languages",
    title: "Languages",
    icon: LanguagesIcon,
  },
  {
    key: "certifications",
    title: "Certifications",
    icon: CertificateIcon,
  },
  {
    key: "awards",
    title: "Awards",
    icon: AwardIcon,
  },
];
