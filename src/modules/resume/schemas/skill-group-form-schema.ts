import { z } from "zod";

import { SKILL_LEVELS } from "../constants/skill-level";
import { requiredText } from "./common";

export const skillSchema = z.object({
  id: z.string(),
  name: requiredText("Skill"),
  level: z.nativeEnum(SKILL_LEVELS),
});

export const skillGroupFormSchema = z.object({
  id: z.string(),
  name: requiredText("Group name"),
  skills: z.array(skillSchema),
});
