export const packageManagers = [
  { name: "npm", command: "npm", install: "i ", run: "run ", x: "npx " },
  { name: "pnpm", command: "pnpm", install: "i ", run: "", x: "pnpm dlx " },
  { name: "bun", command: "bun", install: "i ", run: "run ", x: "bunx " },
  { name: "upm", command: "upm", install: "i ", run: "run ", x: "upx " },
  { name: "yarn", command: "yarn", install: "add ", run: "", x: "yarn dlx " },
  { name: "deno", command: "deno", install: "i npm:", run: "run ", x: "deno run -A npm:" },
  { name: "vlt", command: "vlt", install: "i ", run: "run ", x: "vlx " },
  // { name: 'auto', command: 'npx nypm', install: 'i ', run: 'run ', x: 'npx ' },
] as const;
