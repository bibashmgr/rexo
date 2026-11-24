import { z } from "zod";

import { optionalEmail, optionalUrl } from "./common";

export const personalFormSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: optionalEmail,
  phone: z
    .string()
    .regex(/^[+\d\s().-]*$/, "Use digits, spaces and + ( ) - only"),
  location: z.object({
    streetAddress: z.string(),
    city: z.string(),
    state: z.string(),
    country: z.string(),
    postalCode: z.string(),
  }),
  socials: z.array(optionalUrl),
  summary: z.string(),
});

export type PersonalFormValues = z.infer<typeof personalFormSchema>;
