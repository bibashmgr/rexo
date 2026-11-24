import { z } from "zod";

import { LANGUAGE_PROFICIENCY } from "../constants/language-proficiency";
import { SKILL_LEVELS } from "../constants/skill-level";
import { settingsSchema } from "./settings-form-schema";

/**
 * Structural schema for importing a resume from JSON. It checks shape and types only, not the
 * form rules (required fields, URL format), so an unfinished resume can be exported and
 * re-imported. Missing fields fall back to empty values.
 */
const str = z.string().default("");
const id = z.string().min(1);

export const resumeSchema = z.object({
  personal: z.object({
    firstName: str,
    lastName: str,
    email: str,
    phone: str,
    location: z
      .object({
        streetAddress: str,
        city: str,
        state: str,
        country: str,
        postalCode: str,
      })
      .default({}),
    socials: z.array(z.string()).default([]),
    summary: str,
  }),
  education: z
    .array(
      z.object({
        id,
        order: z.number().default(0),
        institution: str,
        degree: str,
        fieldOfStudy: str,
        startDate: str,
        endDate: str,
        currentlyStudying: z.boolean().default(false),
        grade: str,
        description: str,
      }),
    )
    .default([]),
  experience: z
    .array(
      z.object({
        id,
        order: z.number().default(0),
        company: str,
        position: str,
        employmentType: str,
        startDate: str,
        endDate: str,
        currentlyWorking: z.boolean().default(false),
        description: str,
      }),
    )
    .default([]),
  projects: z
    .array(
      z.object({
        id,
        order: z.number().default(0),
        name: str,
        role: str,
        url: str,
        startDate: str,
        endDate: str,
        description: str,
      }),
    )
    .default([]),
  skillGroups: z
    .array(
      z.object({
        id,
        name: str,
        skills: z
          .array(z.object({ id, name: str, level: z.nativeEnum(SKILL_LEVELS) }))
          .default([]),
      }),
    )
    .default([]),
  languages: z
    .array(z.object({ id, name: str, proficiency: z.nativeEnum(LANGUAGE_PROFICIENCY) }))
    .default([]),
  certifications: z
    .array(z.object({ id, name: str, issuer: str, issueDate: str, credentialUrl: str }))
    .default([]),
  awards: z
    .array(z.object({ id, title: str, issuer: str, issueDate: str, description: str }))
    .default([]),
  customSections: z.array(z.object({ id, title: str, content: str })).default([]),
  settings: settingsSchema,
});
