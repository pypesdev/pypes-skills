#!/usr/bin/env node
// Injects the Pypes routing CLAUDE.md into the host project's root CLAUDE.md,
// wrapped in idempotent <!-- pypes:start --> / <!-- pypes:end --> markers so
// reinstalls replace (not duplicate) the block.
//
// Mirrors the openfunnel-skills postinstall pattern.

const fs = require("node:fs");
const path = require("node:path");

const START = "<!-- pypes:start -->";
const END = "<!-- pypes:end -->";

function targetRoot() {
  // INIT_CWD is set by npm to the directory `npm install` was invoked from.
  // Fall back to CWD so manual runs (node postinstall.js) still work.
  return process.env.INIT_CWD || process.cwd();
}

function selfIsTarget(root) {
  // Skip injection when developing the skills package itself.
  try {
    const pkg = JSON.parse(
      fs.readFileSync(path.join(root, "package.json"), "utf8"),
    );
    return pkg && pkg.name === "pypes";
  } catch {
    return false;
  }
}

function readRouter() {
  return fs.readFileSync(path.join(__dirname, "CLAUDE.md"), "utf8").trim();
}

function injectBlock(existing, router) {
  const block = `${START}\n${router}\n${END}`;
  if (existing.includes(START) && existing.includes(END)) {
    return existing.replace(
      new RegExp(`${START}[\\s\\S]*?${END}`, "m"),
      block,
    );
  }
  const separator = existing.length > 0 && !existing.endsWith("\n\n")
    ? "\n\n"
    : "";
  return `${existing}${separator}${block}\n`;
}

function main() {
  const root = targetRoot();
  if (selfIsTarget(root)) return;

  const claudeMdPath = path.join(root, "CLAUDE.md");
  const existing = fs.existsSync(claudeMdPath)
    ? fs.readFileSync(claudeMdPath, "utf8")
    : "";
  const router = readRouter();
  const next = injectBlock(existing, router);

  if (next === existing) return;

  fs.writeFileSync(claudeMdPath, next);
  console.log(
    `[pypes] routing block ${existing.includes(START) ? "updated" : "installed"} in ${claudeMdPath}`,
  );
}

try {
  main();
} catch (err) {
  console.error(`[pypes] postinstall skipped: ${err.message}`);
  process.exit(0);
}
