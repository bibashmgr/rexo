import type { Component } from "vue";

import ClassicTemplate from "../templates/ClassicTemplate.vue";
import ModernTemplate from "../templates/ModernTemplate.vue";
import MinimalTemplate from "../templates/MinimalTemplate.vue";

export type ResumeTemplate = {
  id: string;
  name: string;
  description: string;
  component: Component;
};

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  {
    id: "TEM_001",
    name: "Classic",
    description: "Single column with a centered header. Safe for any industry.",
    component: ClassicTemplate,
  },
  {
    id: "TEM_002",
    name: "Modern",
    description: "Colored sidebar for contact details, skills and languages.",
    component: ModernTemplate,
  },
  {
    id: "TEM_003",
    name: "Minimal",
    description: "Compact and left-aligned, with thin rules between sections.",
    component: MinimalTemplate,
  },
];

export function getTemplate(id: string): ResumeTemplate {
  return RESUME_TEMPLATES.find((template) => template.id === id) ?? RESUME_TEMPLATES[0]!;
}
