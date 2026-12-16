import { createMcpHandler } from "agents/mcp/server";
import { createServer } from "./server.ts";

// Built once when the Worker starts. It holds only the factory and options,
// never request data, so sharing it between requests is safe.
const mcpHandler = createMcpHandler(createServer, { route: "/mcp" });

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/mcp") {
      return mcpHandler(request, env, ctx);
    }
    return new Response("Not found. The MCP endpoint is /mcp.", { status: 404 });
  },
} satisfies ExportedHandler;
