import { z } from "zod";

export const jobQuerySchema = z.object({
  search: z.string().optional(),
  company: z.string().optional(),
  location: z.string().optional(),
  provider: z.string().optional(),
  remote: z.enum(["true", "false"]).optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(20),
});