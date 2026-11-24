import { z } from "zod";

import { monthString, optionalUrl, requiredText } from "./common";

export const certificationFormSchema = z.object({
  id: z.string(),
  name: requiredText("Certification name"),
  issuer: z.string(),
  issueDate: monthString,
  credentialUrl: optionalUrl,
});
