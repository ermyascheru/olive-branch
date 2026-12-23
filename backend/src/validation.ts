import { z } from "zod";
import { titles } from "../../shared/services.ts";
const optional = z.string().trim().max(120).default("");
export const schema = z
  .strictObject({
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().max(254).pipe(z.email()),
    service: z.enum([...titles, "Collaboration"]),
    company: optional,
    budget: optional,
    message: z.string().trim().min(1).max(4000),
    website: z.literal("").optional(),
  })
  .transform(({ name, email, service, company, budget, message }) => ({
    name,
    email,
    service,
    company,
    budget,
    message,
  }));
export type Inquiry = z.output<typeof schema>;
