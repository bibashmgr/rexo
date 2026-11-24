import { z } from "zod";

import { monthString, requiredText } from "./common";

export const awardFormSchema = z.object({
  id: z.string(),
  title: requiredText("Award title"),
  issuer: z.string(),
  issueDate: monthString,
  description: z.string(),
});
