/**
 * Post-build script that converts TanStack Start output to Vercel Build Output API (v3).
 * Uses an Edge function since TanStack Start outputs a fetch()-based handler.
 */
import { cpSync, mkdirSync, writeFileSync, existsSync, rmSync } from "fs";
import { resolve } from "path";

const root = resolve(import.meta.dirname, "..");
const outputDir = resolve(root, ".vercel/output");
const staticDir = resolve(outputDir, "static");
const fnDir = resolve(outputDir, "functions/ssr.func");

// Clean previous output
if (existsSync(outputDir)) {
  rmSync(outputDir, { recursive: true, force: true });
}

// Create directories
mkdirSync(staticDir, { recursive: true });
mkdirSync(fnDir, { recursive: true });

// 1. Copy client assets to static
cpSync(resolve(root, "dist/client"), staticDir, { recursive: true });

// 2. Copy server bundle to function directory
cpSync(resolve(root, "dist/server"), fnDir, { recursive: true });

// 3. Create Edge function entry that wraps the TanStack Start fetch handler
const entryCode = `import server from "./server.js";

export default async function handler(request) {
  return server.fetch(request, {}, { waitUntil: () => {} });
}

export const config = { runtime: "edge" };
`;

writeFileSync(resolve(fnDir, "index.js"), entryCode);

// 4. Function config
writeFileSync(
  resolve(fnDir, ".vc-config.json"),
  JSON.stringify({ runtime: "edge", entrypoint: "index.js" }, null, 2)
);

// 5. Routing config
writeFileSync(
  resolve(outputDir, "config.json"),
  JSON.stringify(
    {
      version: 3,
      routes: [
        { handle: "filesystem" },
        { src: "/(.*)", dest: "/ssr" },
      ],
    },
    null,
    2
  )
);

console.log("✓ Vercel Build Output created at .vercel/output/");
