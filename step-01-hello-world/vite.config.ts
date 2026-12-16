import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

// cf builds the Worker with Cloudflare's Vite plugin; TypeScript only type-checks.
export default defineConfig({
	plugins: [cloudflare()],
});
