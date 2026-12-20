import { spawn } from "node:child_process";

const mode = process.argv[2] || "dev";
const extraArgs = process.argv.slice(3);

if (!["dev", "start"].includes(mode)) {
  console.error(`Unsupported mode "${mode}". Use "dev" or "start".`);
  process.exit(1);
}

console.log(
  `[cv:private] Starting "next ${mode}" with CV_INCLUDE_PRIVATE=true (reading private fields from .env)`
);

// Run predev init script when starting dev server to match `npm run dev`
const runStep = (command, args) =>
  new Promise((resolve) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
      env: {
        ...process.env,
        CV_INCLUDE_PRIVATE: "true",
      },
    });
    child.on("close", (code) => resolve(code ?? 0));
    child.on("error", (err) => {
      console.error(err);
      resolve(1);
    });
  });

if (mode === "dev") {
  const initCode = await runStep("npx", ["tsx", "src/db/init.ts"]);
  if (initCode !== 0) process.exit(initCode);
}

const nextCode = await runStep("npx", ["next", mode, ...extraArgs]);
process.exit(nextCode);
