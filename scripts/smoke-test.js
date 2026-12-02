#!/usr/bin/env node
// Smoke test — build an npm tarball, install it into a throwaway dir, assert the
// routing block was injected idempotently.

const { execSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const START = "<!-- pypes:start -->";
const END = "<!-- pypes:end -->";

function run(cmd, cwd) {
  return execSync(cmd, { cwd, stdio: ["ignore", "pipe", "pipe"] })
    .toString()
    .trim();
}

function fail(msg) {
  console.error(`[smoke-test] FAIL: ${msg}`);
  process.exit(1);
}

function assertContains(haystack, needle, label) {
  if (!haystack.includes(needle)) fail(`${label} missing: ${needle}`);
}

function assertSingleBlock(contents) {
  const starts = contents.split(START).length - 1;
  const ends = contents.split(END).length - 1;
  if (starts !== 1 || ends !== 1) {
    fail(
      `expected exactly one <!-- pypes:start/end --> block, got start=${starts} end=${ends}`,
    );
  }
}

const repoRoot = path.resolve(__dirname, "..");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pypes-skills-smoke-"));

try {
  console.log(`[smoke-test] packing from ${repoRoot}`);
  const tarball = run(`npm pack --silent`, repoRoot);
  const tarballPath = path.join(repoRoot, tarball);

  console.log(`[smoke-test] tmp install dir: ${tmp}`);
  fs.writeFileSync(
    path.join(tmp, "package.json"),
    JSON.stringify({ name: "smoke-target", version: "0.0.0" }, null, 2),
  );
  fs.writeFileSync(
    path.join(tmp, "CLAUDE.md"),
    "# Target project\n\nSome pre-existing content.\n",
  );

  console.log(`[smoke-test] first install`);
  run(`npm install --silent --no-audit --no-fund "${tarballPath}"`, tmp);
  const after1 = fs.readFileSync(path.join(tmp, "CLAUDE.md"), "utf8");
  assertContains(after1, START, "first-install CLAUDE.md");
  assertContains(after1, END, "first-install CLAUDE.md");
  assertContains(after1, "Pypes — routing guide for agents", "router header");
  assertContains(after1, "Some pre-existing content.", "existing content preserved");
  assertSingleBlock(after1);

  console.log(`[smoke-test] second install (idempotency)`);
  run(`npm install --silent --no-audit --no-fund "${tarballPath}"`, tmp);
  const after2 = fs.readFileSync(path.join(tmp, "CLAUDE.md"), "utf8");
  assertSingleBlock(after2);
  assertContains(after2, "Some pre-existing content.", "existing content preserved after reinstall");

  fs.unlinkSync(tarballPath);
  console.log(`[smoke-test] PASS`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
