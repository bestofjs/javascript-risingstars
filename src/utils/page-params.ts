import { z } from "astro/zod";
import { languageCodeSchema, yearSchema } from "~/schema";

export const paramsSchema = z.object({
  year: yearSchema,
  language: languageCodeSchema,
});

export function parsePageParams(params: unknown) {
  return paramsSchema.parse(params);
}
