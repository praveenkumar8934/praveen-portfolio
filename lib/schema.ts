import { z } from "zod";
import { services } from "@/data/portfolio";
export const categories = [...services.map((s) => s[0]), "Other"];
const line = z
  .string()
  .trim()
  .min(2)
  .max(120)
  .regex(/^[^\r\n]+$/);
export const contact = z
  .object({
    name: line,
    email: z.email().max(254),
    subject: line,
    project: z.enum(categories),
    message: z.string().trim().min(10).max(4000),
    website: z.literal("").optional(),
  })
  .strict();
export type Inquiry = z.infer<typeof contact>;
export const question = z
  .object({ query: z.string().trim().min(2).max(240) })
  .strict();
