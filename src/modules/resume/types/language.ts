import type { LANGUAGE_PROFICIENCY } from "../constants/language-proficiency";

export type LanguageProficiency = (typeof LANGUAGE_PROFICIENCY)[keyof typeof LANGUAGE_PROFICIENCY];

export type Language = {
  id: string;
  name: string;
  proficiency: LanguageProficiency;
};
