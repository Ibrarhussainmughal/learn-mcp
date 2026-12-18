import { exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const PROTOCOL_VERSION = "2026-07-28";

// Sends one tools/call for greet straight into our Worker's fetch handler.
async function callGreet(name: string, id: number): Promise<string> {
  const response = await exports.default.fetch("http://example.com/mcp", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "MCP-Protocol-Version": PROTOCOL_VERSION,
      "Mcp-Method": "tools/call",
      "Mcp-Name": "greet",
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: {
        name: "greet",
        arguments: { name },
        // There is no handshake in this spec, so every request describes its own client.
        _meta: {
          "io.modelcontextprotocol/protocolVersion": PROTOCOL_VERSION,
          "io.modelcontextprotocol/clientInfo": { name: "stateless-test", version: "1.0.0" },
          "io.modelcontextprotocol/clientCapabilities": {},
        },
      },
    }),
  });
  expect(response.status).toBe(200);
  // A stateless server never hands out a session.
  expect(response.headers.get("mcp-session-id")).toBeNull();

  // The reply may come as JSON or as one Server-Sent Event, so read the JSON from either.
  const raw = await response.text();
  const json = raw.startsWith("{") ? raw : raw.split("\n").find((line) => line.startsWith("data: "))!.slice(6);
  const message = JSON.parse(json) as {
    id: number;
    result: { structuredContent: { greeting: string } };
  };
  expect(message.id).toBe(id);
  return message.result.structuredContent.greeting;
}

describe("stateless /mcp", () => {
  it("answers 20 concurrent greet calls, each with its own name", async () => {
    const names = Array.from({ length: 20 }, (_, i) => `User${i + 1}`);
    // Promise.all starts all 20 at once, so they overlap inside the same isolate.
    const greetings = await Promise.all(names.map((name, i) => callGreet(name, i + 1)));

    greetings.forEach((greeting, i) => {
      expect(greeting).toBe(`Hello, ${names[i]}! Welcome to Stockroom.`);
      // No other user's name may appear in this reply.
      for (const other of names) {
        if (other !== names[i]) expect(greeting).not.toContain(`${other}!`);
      }
    });
  });

  it("returns 404 for paths other than /mcp", async () => {
    const response = await exports.default.fetch("http://example.com/");
    expect(response.status).toBe(404);
  });
});
