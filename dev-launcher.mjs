// Tiny launcher used by the Claude Preview tool. Sets cwd to this file's
// directory and spawns the local Vite binary so PostCSS/Tailwind resolve
// their config relative to the project — not the workspace root.

import { spawn } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const vite = resolve(here, "node_modules/vite/bin/vite.js");

const child = spawn(
  process.execPath,
  [vite, "--port", "5173", "--strictPort"],
  { cwd: here, stdio: "inherit" },
);

child.on("exit", (code) => process.exit(code ?? 0));
