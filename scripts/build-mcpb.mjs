import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { deflateRawSync } from "node:zlib";

const root = resolve(import.meta.dirname, "..");
const bundlePath = join(root, "bundle", "skillhub-mcp.mjs");
const logoPath = join(root, "assets", "logo.svg");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const outZip = join(root, "dist", `${pkg.name}.mcpb`);

if (!existsSync(bundlePath)) {
  throw new Error(`Missing ${bundlePath}. Run "npm run build" first.`);
}

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

/**
 * 极简零依赖标准 ZIP 打包器（用于生成跨平台 .mcpb 桌面扩展包）。
 * @param {Array<{ name: string, data: Buffer }>} entries
 * @returns {Buffer}
 */
function buildZipBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replaceAll("\\", "/"), "utf8");
    const raw = entry.data;
    const compressed = deflateRawSync(raw, { level: 9 });
    const crc = crc32(raw);

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    localHeader.writeUInt16LE(8, 8); // deflate
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(compressed.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, compressed);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(8, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(compressed.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

const manifest = {
  manifest_version: "0.4",
  name: pkg.name,
  display_name: "SkillHub",
  version: pkg.version,
  description:
    "Unified local skills & plugins inventory and cheat-sheet dashboard for Antigravity, Codex, and Claude.",
  long_description:
    "Scans local Antigravity (~/.gemini/), shared (~/.agents/skills/), Codex (~/.codex/), and Claude (~/.claude/) configurations read-only, surfaces cross-client sync gaps, copyable prompts, project usage logs, and persistent personal notes.",
  author: {
    name: "Rocky (@superwallex)",
    url: "https://github.com/superwallex/skillhub",
  },
  repository: {
    type: "git",
    url: "https://github.com/superwallex/skillhub",
  },
  homepage: "https://github.com/superwallex/skillhub",
  license: "MIT",
  icon: "assets/logo.svg",
  server: {
    type: "node",
    entry_point: "server/skillhub-mcp.mjs",
    mcp_config: {
      command: "node",
      args: ["${__dirname}/server/skillhub-mcp.mjs"],
    },
  },
  tools: [
    {
      name: "open_skillhub",
      description:
        "Open the SkillHub unified inventory and cheat-sheet dashboard across Antigravity, Codex, and Claude.",
    },
    {
      name: "list_pending_summaries",
      description: "List plugins and skills currently using fallback summaries.",
    },
    {
      name: "save_skillhub_summary",
      description: "Save distilled structured guide summaries to ~/.skillhub/summaries-cache.json.",
    },
    {
      name: "export_skillhub_guide",
      description: "Export a Markdown cheat sheet of installed skills and plugins.",
    },
  ],
  compatibility: {
    claude_desktop: ">=0.10.0",
    platforms: ["win32", "darwin", "linux"],
    runtimes: {
      node: ">=20.0.0",
    },
  },
};

const entries = [
  { name: "manifest.json", data: Buffer.from(JSON.stringify(manifest, null, 2), "utf8") },
  { name: "server/skillhub-mcp.mjs", data: readFileSync(bundlePath) },
];
if (existsSync(logoPath)) {
  entries.push({ name: "assets/logo.svg", data: readFileSync(logoPath) });
}

const zipBuf = buildZipBuffer(entries);
mkdirSync(dirname(outZip), { recursive: true });
writeFileSync(outZip, zipBuf);
console.log(`Built MCPB desktop bundle: ${outZip} (${zipBuf.byteLength} bytes)`);
