// Copies the finished web build into native/www, the folder Capacitor bundles
// into the iPhone app. The web build itself is not changed.
//
// Skipped on purpose:
// - .br and .gz files: precompressed twins for the Node server. The app reads
//   files straight from disk, so they would only double the download size.
import { cpSync, existsSync, rmSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
export const SOURCE = path.resolve(
  here,
  "../../artifacts/tc-reference/dist/public",
);
export const TARGET = path.resolve(here, "../www");

export function shouldCopy(file) {
  return !/\.(br|gz)$/i.test(file);
}

function folderSize(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    total += entry.isDirectory() ? folderSize(full) : statSync(full).size;
  }
  return total;
}

export function copyWebBuild(source = SOURCE, target = TARGET) {
  if (!existsSync(path.join(source, "index.html"))) {
    throw new Error(
      `No web build at ${source}. Run: pnpm --filter @workspace/tc-reference build`,
    );
  }
  rmSync(target, { recursive: true, force: true });
  cpSync(source, target, {
    recursive: true,
    filter: (file) => shouldCopy(file),
  });
  return folderSize(target);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const bytes = copyWebBuild();
  console.log(
    `Copied web build to native/www (${(bytes / 1024 / 1024).toFixed(1)} MB).`,
  );
}
