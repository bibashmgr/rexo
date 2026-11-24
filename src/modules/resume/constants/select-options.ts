import { capitalize } from "../utils/format";
import { LANGUAGE_PROFICIENCY } from "./language-proficiency";
import { SKILL_LEVELS } from "./skill-level";

const toOptions = (values: Record<string, string>) =>
  Object.values(values).map((value) => ({ value, label: capitalize(value) }));

export const PROFICIENCY_OPTIONS = toOptions(LANGUAGE_PROFICIENCY);
export const SKILL_LEVEL_OPTIONS = toOptions(SKILL_LEVELS);
