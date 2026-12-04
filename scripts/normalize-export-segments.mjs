import { copyFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../out/", import.meta.url));

// The static router requests dot-delimited filenames for prefetch segments.
// Next.js can export those segments as nested directories on Windows.
for (const entry of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;

  const source = join(entry.parentPath ?? entry.path, entry.name);
  const segments = relative(output, source).split(sep);
  const segmentStart = segments.findIndex((part) => part.startsWith("__next."));
  if (segmentStart < 0 || segmentStart === segments.length - 1) continue;

  const route = segments.slice(0, segmentStart);
  const filename = segments.slice(segmentStart).join(".");
  copyFileSync(source, join(output, ...route, filename));
}
