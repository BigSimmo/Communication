import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { copyWebBuild, shouldCopy } from "./copy-web-build.mjs";

test("skips precompressed twins only", () => {
  assert.equal(shouldCopy("/a/index.html"), true);
  assert.equal(shouldCopy("/a/assets/app.js"), true);
  assert.equal(shouldCopy("/a/assets/app.js.br"), false);
  assert.equal(shouldCopy("/a/assets/app.js.gz"), false);
});

test("copies a build and refuses a missing one", () => {
  const root = mkdtempSync(path.join(tmpdir(), "native-copy-"));
  const source = path.join(root, "public");
  const target = path.join(root, "www");
  assert.throws(() => copyWebBuild(source, target), /No web build/);
  mkdirSync(path.join(source, "assets"), { recursive: true });
  writeFileSync(path.join(source, "index.html"), "<!doctype html>");
  writeFileSync(path.join(source, "assets", "a.js"), "1");
  writeFileSync(path.join(source, "assets", "a.js.br"), "1");
  copyWebBuild(source, target);
  assert.ok(existsSync(path.join(target, "index.html")));
  assert.ok(existsSync(path.join(target, "assets", "a.js")));
  assert.ok(!existsSync(path.join(target, "assets", "a.js.br")));
});
