import { build } from "esbuild";
import { chmodSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const htmlPath = join(root, "ui", "app.html");
const outFile = join(root, "bundle", "skillhub-mcp.mjs");

if (!existsSync(htmlPath)) {
  throw new Error(`Missing ${htmlPath}. Run "npm run build:ui" first.`);
}

const embeddedHtml = readFileSync(htmlPath, "utf8");
mkdirSync(dirname(outFile), { recursive: true });

await build({
  entryPoints: [join(root, "server", "index.mjs")],
  outfile: outFile,
  bundle: true,
  platform: "node",
  format: "esm",
  target: ["node20"],
  minify: true,
  external: ["node:*"],
  define: {
    __EMBEDDED_APP_HTML__: JSON.stringify(embeddedHtml),
  },
  banner: {
    js: [
      "#!/usr/bin/env node",
      'import { createRequire as __createRequire } from "node:module";',
      'import { dirname as __bundleDirname } from "node:path";',
      'import { fileURLToPath as __bundleFileUrlToPath } from "node:url";',
      "const require = __createRequire(import.meta.url);",
      "const __filename = __bundleFileUrlToPath(import.meta.url);",
      "const __dirname = __bundleDirname(__filename);",
    ].join("\n"),
  },
});

try {
  chmodSync(outFile, 0o755);
} catch {
  // Windows ignores POSIX mode bits
}

console.log(`Built standalone bundle: ${outFile} (${readFileSync(outFile).byteLength} bytes)`);
