import { z } from "zod";

import type { Education } from "../types/education";
import { monthString, refineDateRange, requiredText } from "./common";

export const educationFormSchema = z
  .object({
    id: z.string(),
    order: z.number(),
    institution: requiredText("Institution"),
    degree: z.string(),
    fieldOfStudy: z.string(),
    startDate: monthString,
    endDate: monthString,
    currentlyStudying: z.boolean(),
    grade: z.string(),
    description: z.string(),
  })
  .refine(...refineDateRange<Education>((value) => value.currentlyStudying));
