import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

// Runs the tests inside workerd, the same runtime as production,
// reading the Worker's settings from cloudflare.config.ts.
export default defineConfig({
  plugins: [cloudflareTest({ config: true })],
  // The first run on a machine compiles everything, which can pass Vitest's 5-second default.
  test: { testTimeout: 30_000 },
});
