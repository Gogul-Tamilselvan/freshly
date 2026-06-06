/**
 * Post-build script that converts TanStack Start output to Vercel Build Output API (v3).
 * Uses a Node.js serverless function for SSR.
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

// 3. Create Node.js serverless function entry
const entryCode = `
import server from "./server.js";

export default async function handler(req, res) {
  try {
    // Build the URL from the incoming request
    const protocol = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
    const url = new URL(req.url, protocol + "://" + host);

    // Build headers
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value) {
        if (Array.isArray(value)) {
          value.forEach((v) => headers.append(key, v));
        } else {
          headers.set(key, value);
        }
      }
    }

    // Collect body for non-GET/HEAD
    let body = undefined;
    if (req.method !== "GET" && req.method !== "HEAD") {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      if (chunks.length > 0) {
        body = Buffer.concat(chunks);
      }
    }

    const webReq = new Request(url.toString(), {
      method: req.method,
      headers,
      body,
      duplex: "half",
    });

    const webRes = await server.fetch(webReq, {}, { waitUntil: () => {} });

    // Write response
    res.statusCode = webRes.status;
    for (const [key, value] of webRes.headers.entries()) {
      res.setHeader(key, value);
    }

    if (webRes.body) {
      const reader = webRes.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
    }
    res.end();
  } catch (e) {
    console.error("SSR Error:", e);
    res.statusCode = 500;
    res.setHeader("content-type", "text/html");
    res.end("<h1>Internal Server Error</h1>");
  }
}
`;

writeFileSync(resolve(fnDir, "index.mjs"), entryCode);

// 4. Function config — Node.js runtime (NOT edge)
writeFileSync(
  resolve(fnDir, ".vc-config.json"),
  JSON.stringify(
    {
      runtime: "nodejs20.x",
      handler: "index.mjs",
      launcherType: "Nodejs",
      maxDuration: 30,
    },
    null,
    2
  )
);

// 5. Routing config
writeFileSync(
  resolve(outputDir, "config.json"),
  JSON.stringify(
    {
      version: 3,
      routes: [
        // Serve static client assets directly
        { handle: "filesystem" },
        // Everything else goes to the SSR function
        { src: "/(.*)", dest: "/ssr" },
      ],
    },
    null,
    2
  )
);

console.log("✓ Vercel Build Output created at .vercel/output/");
