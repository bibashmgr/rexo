import { z } from "zod";

import type { Project } from "../types/project";
import { monthString, optionalUrl, refineDateRange, requiredText } from "./common";

export const projectFormSchema = z
  .object({
    id: z.string(),
    order: z.number(),
    name: requiredText("Project name"),
    role: z.string(),
    url: optionalUrl,
    startDate: monthString,
    endDate: monthString,
    description: z.string(),
  })
  .refine(...refineDateRange<Project>(() => false));
