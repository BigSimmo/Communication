import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const run = (command, args, options = {}) =>
  spawnSync(command, args, { encoding: "utf8", ...options });
const posix = { skip: process.platform === "win32" };

test(
  "the installer activates executable hooks that reject staged private-key headers",
  posix,
  (t) => {
    const root = mkdtempSync(join(tmpdir(), "communication-hook-test-"));
    t.after(() =>
      rmSync(root, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 100,
      }),
    );
    const git = (...args) => run("git", ["-C", root, ...args]);
    assert.equal(git("init", "-q").status, 0);
    mkdirSync(join(root, ".githooks"));
    mkdirSync(join(root, "scripts"));
    for (const name of ["pre-commit", "pre-push"]) {
      const hook = new URL(`../.githooks/${name}`, import.meta.url);
      assert.notEqual(
        statSync(hook).mode & 0o111,
        0,
        `${name} must be executable`,
      );
      copyFileSync(hook, join(root, ".githooks", name));
    }
    const installer = join(root, "scripts", "install-git-hooks.mjs");
    copyFileSync(
      new URL("./install-git-hooks.mjs", import.meta.url),
      installer,
    );
    const installed = run(process.execPath, [installer]);
    assert.equal(installed.status, 0, installed.stderr);
    assert.equal(
      git("config", "--local", "core.hooksPath").stdout.trim(),
      ".githooks",
    );

    for (const kind of [
      "RSA PRIVATE KEY",
      "EC PRIVATE KEY",
      "OPENSSH PRIVATE KEY",
      "PRIVATE KEY",
      "ENCRYPTED PRIVATE KEY",
      "PGP PRIVATE KEY BLOCK",
      "PUBLIC KEY",
    ]) {
      // Synthetic header only; no key material is generated or staged.
      writeFileSync(
        join(root, "header.txt"),
        ["-----", "BEGIN ", kind, "-----", "\n"].join(""),
      );
      assert.equal(git("add", "header.txt").status, 0);
      const commit = git(
        "-c",
        "user.name=Hook Test",
        "-c",
        "user.email=test@example.invalid",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "-qm",
        "synthetic header",
      );
      const isPublic = kind === "PUBLIC KEY";
      assert.equal(
        commit.status,
        isPublic ? 0 : 1,
        `${kind}: ${commit.stderr}`,
      );
      if (!isPublic)
        assert.match(commit.stderr, /potential API token or private key/);
    }
  },
);

test("the pre-push hook has no protected-branch override", posix, () => {
  const hook = new URL("../.githooks/pre-push", import.meta.url);
  const zero = "0".repeat(40);
  for (const branch of ["main", "master", "feature/synthetic"]) {
    const ref = `refs/heads/${branch}`;
    const result = run("sh", [hook.pathname, "origin"], {
      env: { ...process.env, CONFIRM_PUSH_TO_MAIN: "I_CONFIRM_PUSH_TO_MAIN" },
      input: `${ref} ${"a".repeat(40)} ${ref} ${zero}\n`,
    });
    const isProtected = branch === "main" || branch === "master";
    assert.equal(
      result.status,
      isProtected ? 1 : 0,
      `${ref}: ${result.stderr}`,
    );
    if (isProtected)
      assert.match(result.stderr, /Refusing push to protected branch/);
  }
});

test(
  "the pre-push hook unconditionally blocks non-fast-forward feature pushes",
  posix,
  (t) => {
    const root = mkdtempSync(join(tmpdir(), "communication-prepush-test-"));
    t.after(() =>
      rmSync(root, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 100,
      }),
    );
    const git = (...args) => run("git", ["-C", root, ...args]);
    assert.equal(git("init", "-q").status, 0);
    const commit = (content, message) => {
      writeFileSync(join(root, "file.txt"), content);
      assert.equal(git("add", "file.txt").status, 0);
      const res = git(
        "-c",
        "user.name=Hook Test",
        "-c",
        "user.email=test@example.invalid",
        "-c",
        "commit.gpgsign=false",
        "commit",
        "-qm",
        message,
      );
      assert.equal(res.status, 0, res.stderr);
      return git("rev-parse", "HEAD").stdout.trim();
    };
    const c1 = commit("one\n", "first");
    const c2 = commit("two\n", "second");
    const zero = "0".repeat(40);
    const hook = new URL("../.githooks/pre-push", import.meta.url);
    const ref = "refs/heads/feature/synthetic";
    const env = {
      ...process.env,
      CONFIRM_PUSH_TO_MAIN: "I_CONFIRM_PUSH_TO_MAIN",
    };

    const ff = run("sh", [hook.pathname, "origin"], {
      cwd: root,
      env,
      input: `${ref} ${c2} ${ref} ${c1}\n`,
    });
    assert.equal(ff.status, 0, ff.stderr);

    const del = run("sh", [hook.pathname, "origin"], {
      cwd: root,
      env,
      input: `(delete) ${zero} ${ref} ${c2}\n`,
    });
    assert.equal(del.status, 0, del.stderr);

    const rewind = run("sh", [hook.pathname, "origin"], {
      cwd: root,
      env,
      input: `${ref} ${c1} ${ref} ${c2}\n`,
    });
    assert.equal(rewind.status, 1, "expected rewind push to be blocked");
    assert.match(rewind.stderr, /force-push/);

    const unknownTip = run("sh", [hook.pathname, "origin"], {
      cwd: root,
      env,
      input: `${ref} ${c2} ${ref} ${"b".repeat(40)}\n`,
    });
    assert.equal(
      unknownTip.status,
      1,
      "expected unknown remote tip to be blocked",
    );
    assert.match(unknownTip.stderr, /remote tip is not in this checkout/);
  },
);
