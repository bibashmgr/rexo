import type { Resume } from "../types/resume";
import { DEFAULT_RESUME } from "./default-resume";

/** Fictional resume used as the editor's first-visit content and to show off the templates on marketing pages. */
export const SAMPLE_RESUME: Resume = {
  ...DEFAULT_RESUME,
  personal: {
    firstName: "Sita",
    lastName: "Gurung",
    email: "sita.gurung@example.com",
    phone: "+977 9851234567",
    location: {
      streetAddress: "",
      city: "Lalitpur",
      state: "Bagmati Province",
      country: "Nepal",
      postalCode: "",
    },
    socials: ["https://linkedin.com/in/sitagurung", "https://github.com/sitagurung"],
    summary:
      "Product-minded frontend engineer from Lalitpur with 6 years of experience building fast, accessible web apps for teams in Nepal and abroad. I enjoy turning messy requirements into simple interfaces and mentoring newer developers.",
  },
  experience: [
    {
      id: "exp-1",
      order: 0,
      company: "Sagarmatha Labs, Kathmandu",
      position: "Senior Frontend Engineer",
      employmentType: "Full-time",
      startDate: "2022-03",
      endDate: "",
      currentlyWorking: true,
      description:
        "Led the move from a legacy jQuery app to Vue 3, cutting page load time by 45%\nBuilt a shared component library used by 6 product teams\nMentored 4 junior engineers through structured code reviews",
    },
    {
      id: "exp-2",
      order: 1,
      company: "Patan Digital Studio, Lalitpur",
      position: "Frontend Developer",
      employmentType: "Full-time",
      startDate: "2019-06",
      endDate: "2022-02",
      currentlyWorking: false,
      description:
        "Shipped 20+ marketing sites and dashboards for clients in tourism, banking and health\nIntroduced automated accessibility checks, reaching WCAG AA on all new work",
    },
  ],
  education: [
    {
      id: "edu-1",
      order: 0,
      institution: "Pulchowk Campus, IOE, Tribhuvan University",
      degree: "BE",
      fieldOfStudy: "Computer Engineering",
      startDate: "2014-11",
      endDate: "2019-03",
      currentlyStudying: false,
      grade: "Distinction",
      description: "",
    },
  ],
  projects: [
    {
      id: "proj-1",
      order: 0,
      name: "Yatra",
      role: "Creator",
      url: "https://github.com/sitagurung/yatra",
      startDate: "2023-01",
      endDate: "2023-08",
      description:
        "Offline-first trekking planner for Annapurna and Everest region trails, with 2k monthly users, built with Vue and IndexedDB",
    },
  ],
  skillGroups: [
    {
      id: "sg-1",
      name: "Frontend",
      skills: [
        { id: "s-1", name: "TypeScript", level: "expert" },
        { id: "s-2", name: "Vue", level: "expert" },
        { id: "s-3", name: "CSS", level: "advanced" },
      ],
    },
    {
      id: "sg-2",
      name: "Tools",
      skills: [
        { id: "s-4", name: "Vite", level: "advanced" },
        { id: "s-5", name: "Playwright", level: "intermediate" },
      ],
    },
  ],
  languages: [
    { id: "lang-1", name: "Nepali", proficiency: "native" },
    { id: "lang-2", name: "English", proficiency: "professional" },
    { id: "lang-3", name: "Hindi", proficiency: "conversational" },
  ],
  settings: {
    ...DEFAULT_RESUME.settings,
    primaryColor: "#1e3a8a",
    visibleSections: [
      "personal",
      "experience",
      "education",
      "projects",
      "skillGroups",
      "languages",
    ],
    sectionOrder: [
      "personal",
      "experience",
      "education",
      "projects",
      "skillGroups",
      "languages",
      "certifications",
      "awards",
    ],
  },
};
