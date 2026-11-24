import type { ListSectionKey } from "../constants/editor-sections";
import type { Award } from "./award";
import type { Certification } from "./certificate";
import type { CustomSection } from "./custom-section";
import type { Education } from "./education";
import type { Experience } from "./experience";
import type { Language } from "./language";
import type { Personal } from "./personal";
import type { Project } from "./project";
import type { Settings } from "./settings";
import type { SkillGroup } from "./skill";

export type Resume = {
  personal: Personal;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skillGroups: SkillGroup[];
  languages: Language[];
  certifications: Certification[];
  awards: Award[];
  customSections: CustomSection[];
  settings: Settings;
};

/** Item type held by each list section, e.g. ListItem<"education"> = Education. */
export type ListItemMap = { [K in ListSectionKey]: Resume[K][number] };
export type ListItem<K extends ListSectionKey> = ListItemMap[K];
