import { computed, toValue, type MaybeRefOrGetter } from "vue";

import type { Resume } from "../types/resume";
import { SECTION_TITLES, type SectionKey } from "../constants/editor-sections";
import {
  capitalize,
  formatDateRange,
  formatMonth,
  joinNonEmpty,
  prettyUrl,
  toBullets,
} from "../utils/format";

export type ContactItem = {
  kind: "email" | "phone" | "location" | "link";
  label: string;
  href?: string;
};

export type Entry = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  meta: string;
  link?: { label: string; href: string };
  bullets: string[];
};

export type EntriesSection = { kind: "entries"; key: SectionKey; title: string; entries: Entry[] };
export type SkillsSection = {
  kind: "skills";
  key: SectionKey;
  title: string;
  groups: { id: string; name: string; skills: { id: string; name: string; level: string }[] }[];
};
export type LanguagesSection = {
  kind: "languages";
  key: SectionKey;
  title: string;
  languages: { id: string; name: string; proficiency: string }[];
};

export type SectionView = EntriesSection | SkillsSection | LanguagesSection;

function buildSection(resume: Resume, key: SectionKey): SectionView | null {
  const title = SECTION_TITLES[key];

  switch (key) {
    case "education":
      return {
        kind: "entries",
        key,
        title,
        entries: resume.education.map((item) => ({
          id: item.id,
          title: joinNonEmpty([item.degree, item.fieldOfStudy], ", ") || item.institution,
          subtitle: item.degree || item.fieldOfStudy ? item.institution : "",
          date: formatDateRange(item.startDate, item.endDate, item.currentlyStudying),
          meta: item.grade ? `Grade: ${item.grade}` : "",
          bullets: toBullets(item.description),
        })),
      };
    case "experience":
      return {
        kind: "entries",
        key,
        title,
        entries: resume.experience.map((item) => ({
          id: item.id,
          title: item.position,
          subtitle: item.company,
          date: formatDateRange(item.startDate, item.endDate, item.currentlyWorking),
          meta: item.employmentType,
          bullets: toBullets(item.description),
        })),
      };
    case "projects":
      return {
        kind: "entries",
        key,
        title,
        entries: resume.projects.map((item) => ({
          id: item.id,
          title: item.name,
          subtitle: item.role,
          date: formatDateRange(item.startDate, item.endDate),
          meta: "",
          link: item.url ? { label: prettyUrl(item.url), href: item.url } : undefined,
          bullets: toBullets(item.description),
        })),
      };
    case "certifications":
      return {
        kind: "entries",
        key,
        title,
        entries: resume.certifications.map((item) => ({
          id: item.id,
          title: item.name,
          subtitle: item.issuer,
          date: formatMonth(item.issueDate),
          meta: "",
          link: item.credentialUrl
            ? { label: prettyUrl(item.credentialUrl), href: item.credentialUrl }
            : undefined,
          bullets: [],
        })),
      };
    case "awards":
      return {
        kind: "entries",
        key,
        title,
        entries: resume.awards.map((item) => ({
          id: item.id,
          title: item.title,
          subtitle: item.issuer,
          date: formatMonth(item.issueDate),
          meta: "",
          bullets: toBullets(item.description),
        })),
      };
    case "skillGroups":
      return {
        kind: "skills",
        key,
        title,
        groups: resume.skillGroups
          .map((group) => ({
            id: group.id,
            name: group.name,
            skills: group.skills
              .filter((skill) => skill.name.trim())
              .map((skill) => ({ id: skill.id, name: skill.name, level: capitalize(skill.level) })),
          }))
          .filter((group) => group.name.trim() || group.skills.length),
      };
    case "languages":
      return {
        kind: "languages",
        key,
        title,
        languages: resume.languages
          .filter((language) => language.name.trim())
          .map((language) => ({
            id: language.id,
            name: language.name,
            proficiency: capitalize(language.proficiency),
          })),
      };
    default:
      return null;
  }
}

function isEmpty(section: SectionView): boolean {
  if (section.kind === "entries") {
    return !section.entries.some((entry) => entry.title || entry.subtitle);
  }
  if (section.kind === "skills") return section.groups.length === 0;
  return section.languages.length === 0;
}

/** Display-ready data for templates: formatted header plus visible, non-empty sections in order. */
export function useResumeView(source: MaybeRefOrGetter<Resume>) {
  return computed(() => {
    const resume = toValue(source);
    const { personal, settings } = resume;
    const { location } = personal;

    const locationLabel = joinNonEmpty(
      [
        location.streetAddress,
        location.city,
        joinNonEmpty([location.state, location.postalCode], " "),
        location.country,
      ],
      ", ",
    );

    const contacts: ContactItem[] = [
      personal.email && { kind: "email", label: personal.email, href: `mailto:${personal.email}` },
      personal.phone && { kind: "phone", label: personal.phone, href: `tel:${personal.phone}` },
      locationLabel && { kind: "location", label: locationLabel },
      ...personal.socials
        .filter((url) => url.trim())
        .map((url) => ({ kind: "link", label: prettyUrl(url), href: url })),
    ].filter(Boolean) as ContactItem[];

    const sections = settings.sectionOrder
      .filter((key) => key !== "personal" && settings.visibleSections.includes(key))
      .map((key) => buildSection(resume, key))
      .filter((section): section is SectionView => !!section && !isEmpty(section));

    return {
      fullName: joinNonEmpty([personal.firstName, personal.lastName], " ") || "Your Name",
      contacts,
      summary: toBullets(personal.summary).length ? personal.summary.trim() : "",
      sections,
      settings,
    };
  });
}

export type ResumeView = ReturnType<typeof useResumeView>["value"];
