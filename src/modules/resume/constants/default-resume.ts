import type { Award } from "../types/award";
import type { Certification } from "../types/certificate";
import type { Education } from "../types/education";
import type { Experience } from "../types/experience";
import type { Language } from "../types/language";
import type { Personal } from "../types/personal";
import type { Project } from "../types/project";
import type { Resume } from "../types/resume";
import type { Skill, SkillGroup } from "../types/skill";
import { LANGUAGE_PROFICIENCY } from "./language-proficiency";
import { SKILL_LEVELS } from "./skill-level";

export const DEFAULT_PERSONAL: Personal = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  location: {
    streetAddress: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
  },
  socials: [],
  summary: "",
};

export const DEFAULT_RESUME: Resume = {
  personal: DEFAULT_PERSONAL,
  education: [],
  experience: [],
  projects: [],
  skillGroups: [],
  languages: [],
  certifications: [],
  awards: [],
  customSections: [],
  settings: {
    fontFamily: "Inter",
    fontSize: 14,
    pageSize: "A4",
    primaryColor: "#000000",
    templateId: "TEM_001",
    sectionOrder: [
      "personal",
      "education",
      "experience",
      "projects",
      "skillGroups",
      "languages",
      "certifications",
      "awards",
    ],
    visibleSections: ["personal", "education", "experience", "projects"],
  },
};

const newId = () => crypto.randomUUID();

export const createEducation = (): Education => ({
  id: newId(),
  order: 0,
  institution: "",
  degree: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  currentlyStudying: false,
  grade: "",
  description: "",
});

export const createExperience = (): Experience => ({
  id: newId(),
  order: 0,
  company: "",
  position: "",
  employmentType: "",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
  description: "",
});

export const createProject = (): Project => ({
  id: newId(),
  order: 0,
  name: "",
  role: "",
  url: "",
  startDate: "",
  endDate: "",
  description: "",
});

export const createSkill = (): Skill => ({
  id: newId(),
  name: "",
  level: SKILL_LEVELS.INTERMEDIATE,
});

export const createSkillGroup = (): SkillGroup => ({
  id: newId(),
  name: "",
  skills: [createSkill()],
});

export const createLanguage = (): Language => ({
  id: newId(),
  name: "",
  proficiency: LANGUAGE_PROFICIENCY.PROFESSIONAL,
});

export const createCertification = (): Certification => ({
  id: newId(),
  name: "",
  issuer: "",
  issueDate: "",
  credentialUrl: "",
});

export const createAward = (): Award => ({
  id: newId(),
  title: "",
  issuer: "",
  issueDate: "",
  description: "",
});
