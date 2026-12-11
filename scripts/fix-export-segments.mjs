// Workaround for a Next.js 16.5 static-export bug: the build writes per-segment prefetch
// files as nested folders (out/documents/__next.documents/__PAGE__.txt), but the client
// requests them as one dotted filename (out/documents/__next.documents.__PAGE__.txt).
// The prefetch 404s, so every tab switch waits for a network round-trip.
// This copies each nested file to the dotted name the client asks for.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
let copied = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) flatten(full, dir, entry.name);
    else walk(full);
  }
}

// out/route/__next.a/b/c.txt -> out/route/__next.a.b.c.txt
function flatten(segDir, routeDir, prefix) {
  for (const entry of fs.readdirSync(segDir, { withFileTypes: true })) {
    const full = path.join(segDir, entry.name);
    if (entry.isDirectory()) {
      flatten(full, routeDir, `${prefix}.${entry.name}`);
    } else {
      const target = path.join(routeDir, `${prefix}.${entry.name}`);
      if (!fs.existsSync(target)) {
        fs.copyFileSync(full, target);
        copied++;
      }
    }
  }
}

walk(OUT);
console.log(`fix-export-segments: ${copied} segment file(s) copied`);
