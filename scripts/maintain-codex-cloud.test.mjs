import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(
  new URL("./maintain-codex-cloud.sh", import.meta.url),
);

test(
  "cloud maintenance reconciles cached dependencies and propagates frozen install failures",
  { skip: process.platform === "win32" },
  (t) => {
    const root = mkdtempSync(join(tmpdir(), "communication-cloud-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const env = { PATH: process.env.PATH, HOME: root, NVM_DIR: root };
    execFileSync("git", ["init", "-q"], { cwd: root, env });
    mkdirSync(join(root, "node_modules"));
    writeFileSync(join(root, ".nvmrc"), "24\n");
    writeFileSync(join(root, "pnpm-lock.yaml"), "new revision\n");
    const cached = join(root, "node_modules", "revision");
    writeFileSync(cached, "old revision\n");
    // Stub the toolchain before the script can select a host Node or package manager.
    writeFileSync(
      join(root, "nvm.sh"),
      `
    nvm() { :; }
    node() { echo 24; }
    pnpm() {
      [[ "$#" == 2 && "$1" == install && "$2" == --frozen-lockfile ]] || return 42
      [[ -z "$FAIL_INSTALL" ]] || return 23
      cp pnpm-lock.yaml node_modules/revision
    }
  `,
    );
    function maintain(fail) {
      return spawnSync("bash", [script], {
        cwd: root,
        env: { ...env, FAIL_INSTALL: fail ? "yes" : "" },
        encoding: "utf8",
      });
    }
    const result = maintain(false);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(readFileSync(cached, "utf8"), "new revision\n");
    const failed = maintain(true);
    assert.equal(failed.status, 23, failed.stderr);
    assert.doesNotMatch(failed.stdout, /maintenance complete/);
  },
);
