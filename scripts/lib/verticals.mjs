/**
 * Vertical id list for root tooling (Access-only repository).
 * Filter: `--vertical=access` (default resolves to existing vertical folders).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ALL_VERTICALS = Object.freeze(["access"]);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.join(__dirname, "../..");

/**
 * @param {string[]} argv
 * @param {{ requireExisting?: boolean }} [opts]
 * @returns {string[]}
 */
export function resolveVerticals(argv = process.argv.slice(2), opts = {}) {
  const { requireExisting = true } = opts;
  const arg = argv.find((a) => a.startsWith("--vertical="));
  let selected = ALL_VERTICALS;
  if (arg) {
    const raw = arg.slice("--vertical=".length).trim();
    if (!raw) {
      throw new Error("--vertical= requires at least one id (access)");
    }
    selected = raw.split(",").map((s) => s.trim()).filter(Boolean);
    for (const id of selected) {
      if (!ALL_VERTICALS.includes(id)) {
        throw new Error(`Unknown vertical "${id}". Expected one of: ${ALL_VERTICALS.join(", ")}`);
      }
    }
  }

  if (!requireExisting) return selected;

  return selected.filter((id) => {
    const dir = path.join(REPO_ROOT, "verticals", id);
    return fs.existsSync(dir);
  });
}

/** @param {string} verticalId */
export function verticalRoot(verticalId) {
  return path.join(REPO_ROOT, "verticals", verticalId);
}
