import type { SKILL_LEVELS } from "../constants/skill-level";

export type SkillLevel = (typeof SKILL_LEVELS)[keyof typeof SKILL_LEVELS];

export type Skill = {
  id: string;
  name: string;
  level: SkillLevel;
};

export type SkillGroup = {
  id: string;
  name: string;
  skills: Skill[];
};
