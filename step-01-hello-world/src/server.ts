import { McpServer } from "@modelcontextprotocol/server";
import { registerGetTime } from "./tools/get-time.ts";
import { registerGreet } from "./tools/greet.ts";

// The factory. createMcpHandler calls it once for EVERY request, so each request gets
// its own McpServer and nothing about one request can leak into another.
export function createServer(): McpServer {
  const server = new McpServer({ name: "learn-mcp-step-01", version: "1.0.0" });
  registerGreet(server);
  registerGetTime(server);
  return server;
}
