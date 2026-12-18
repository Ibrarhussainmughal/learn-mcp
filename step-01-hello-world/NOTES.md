# Step 01 notes

**Live MCP URL:** https://learn-mcp-step-01.gen-mcp.workers.dev/mcp

A minimal remote MCP server on Cloudflare Workers with two tools, `greet` and `get_time`, served over Streamable HTTP at `/mcp` with no auth.

## How it works

- `src/index.ts` creates the handler once with `createMcpHandler` (from `agents/mcp/server`). It holds no request data, so it is safe to share. Only `/mcp` is served; every other path returns 404.
- `src/server.ts` is the factory. The handler calls it on every request, so each request gets a fresh `McpServer` with the tools registered. Nothing about a request is kept in module scope.
- `src/tools/greet.ts` and `src/tools/get-time.ts` each define one tool with a Zod 4 input and output schema, annotations, a text summary and `structuredContent`.
- Versions are pinned: `agents` 0.36.0 with `@modelcontextprotocol/server` 2.4.0 (the peer version `agents` lists; MCP SDK v2, not `@modelcontextprotocol/sdk`), `zod` 4.6.7, TypeScript 7.0.2 (type-check only), `cf` 1.1.0.

## Run locally

```
cd step-01-hello-world
npm install
npm run dev        # cf dev, serves http://localhost:5173/mcp
```

npm 12 blocks install scripts by default. `workerd` (the local Workers runtime) needs its script, so it is allowed in `package.json` under `allowScripts`.

Inspect it with the MCP Inspector: `npx @modelcontextprotocol/inspector`, choose **Streamable HTTP**, connect to `http://localhost:5173/mcp`, then **Tools → List Tools** and run each tool.

## Test

```
npm run typecheck  # cf workers types && tsc
npm test           # vitest in the Workers runtime (@cloudflare/vitest-plugin)
```

`test/stateless.test.ts` sends 20 concurrent `tools/call` requests to `greet` with different names and checks each reply has its own name, its own id and no `mcp-session-id`. It also checks that `/` returns 404.

Experiment: when one `McpServer` was shared at module level instead of built in the factory, the concurrent test failed with HTTP 500, because one server can serve only one request's transport at a time. Shared module state would also let one user's data leak into another's reply.

Note: the very first `npm test` on Windows timed out at 5 seconds while Vite compiled for the first time, so I set the limit to 30 seconds in `vitest.config.ts`. Later runs usually pass in under 20 seconds.

## Deploy

```
npx cf auth login  # approve in the browser
npm run deploy     # cf deploy
```

The account needs a workers.dev subdomain first (Workers & Pages → Account details → Subdomain). Mine is `gen-mcp`.

## Connected clients

- **Claude:** added once under Customize → Connectors → Add custom connector, sign-in method "No sign-in". `greet` works (see `claude.png`).
- **ChatGPT:** added at chatgpt.com/plugins → + → Add custom MCP server, no auth, then `@learn-mcp-step-01 greet Ibrar`. It worked on the **ChatGPT Free** plan, although OpenAI's help page (2026-12-17) lists custom MCP servers for Business and Enterprise/Edu (see `chatgpt.png`).

## Schema error vs tool error

An empty-name error means something is missing or incorrect in the input, while a Mars/Base error means the input is accepted but the tool cannot handle the requested value.

## Practice questions

Practice: 1 B, 2 D, 3 A, 4 C, 5 A, 6 C, 7 B, 8 D, 9 B, 10 C, 11 D, 12 C, 13 B, 14 A, 15 A

## Reflection

- What I learned: I learned how an MCP server works, how tools communicate with clients, and the difference between schema errors and tool errors.
- What was hard and how I got past it: Understanding the difference between input validation errors and tool errors was a little confusing, but the examples helped me understand it.
- What I will learn next on my own: I will learn more about how MCP tools work, how to define their inputs, and how clients use them to perform tasks.
