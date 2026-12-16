import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const getTimeInput = z.object({
  timezone: z
    .string()
    .min(1)
    .max(64)
    .optional()
    .describe('An IANA time zone name such as "Asia/Karachi" or "Europe/London". Leave it out for UTC.'),
});

const getTimeOutput = z.object({
  timezone: z.string().describe("The IANA time zone the time is shown in."),
  localTime: z.string().describe("The current date and time in that zone, in a readable form."),
  iso: z.string().describe("The current moment as an ISO 8601 UTC timestamp."),
});

// Intl throws a RangeError for an unknown zone, so we check before formatting.
function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function registerGetTime(server: McpServer): void {
  server.registerTool(
    "get_time",
    {
      title: "Get the current time",
      description:
        "Get the current date and time, optionally in a given IANA time zone (for a city, pass its zone, e.g. Lahore is \"Asia/Karachi\"). Use this when the user asks what time or date it is. Not for greeting people.",
      inputSchema: getTimeInput,
      outputSchema: getTimeOutput,
      // Not idempotent: the answer changes every second.
      annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: false, openWorldHint: false },
    },
    async ({ timezone }) => {
      const zone = timezone ?? "UTC";
      if (!isValidTimeZone(zone)) {
        // A recoverable error: the model reads it and can retry with a valid zone.
        return {
          isError: true,
          content: [
            { type: "text", text: `"${zone}" is not a valid IANA time zone. Try a name like "Asia/Karachi" or "America/New_York".` },
          ],
        };
      }
      const now = new Date();
      const localTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: zone, dateStyle: "full", timeStyle: "long",
      }).format(now);
      const output = { timezone: zone, localTime, iso: now.toISOString() };
      return { content: [{ type: "text", text: `It is ${localTime} (${zone}).` }], structuredContent: output };
    },
  );
}
