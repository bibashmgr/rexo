import { z } from "zod";

import { LANGUAGE_PROFICIENCY } from "../constants/language-proficiency";
import { requiredText } from "./common";

export const languageFormSchema = z.object({
  id: z.string(),
  name: requiredText("Language"),
  proficiency: z.nativeEnum(LANGUAGE_PROFICIENCY),
});
