import { z } from "zod";

import type { Experience } from "../types/experience";
import { monthString, refineDateRange, requiredText } from "./common";

export const experienceFormSchema = z
  .object({
    id: z.string(),
    order: z.number(),
    company: requiredText("Company"),
    position: requiredText("Position"),
    employmentType: z.string(),
    startDate: monthString,
    endDate: monthString,
    currentlyWorking: z.boolean(),
    description: z.string(),
  })
  .refine(...refineDateRange<Experience>((value) => value.currentlyWorking));
