"use server";

import { z } from "zod";
import { getEnv } from "@/lib/env";

const clientErrorSchema = z.object({
  message: z.string().max(1000),
  stack: z.string().max(4000).optional(),
  path: z.string().max(500),
  release: z.string().max(50).optional(),
});

/** Logs a browser error for Workers Logs and Issues; `CLIENT_ERROR_REPORTS: "off"` turns it off. */
export const reportClientError = async (input: unknown) => {
  const { CLIENT_ERROR_REPORTS: reports } = await getEnv();
  if (reports === "off") return;
  const parsed = clientErrorSchema.safeParse(input);
  if (!parsed.success) return;

  const { message, stack, path, release = "unknown release" } = parsed.data;
  // Issues groups by the logged message: one issue per distinct error and release.
  console.error(JSON.stringify({ message: `Client error ${release}: ${message}`, stack, path }));
};
