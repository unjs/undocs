import { defineAppConfig } from "@app/composables/useAppConfig.ts";
export default defineAppConfig({
  docs: {
    socialBackground: "https://github.com/unjs/undocs/blob/main/assets/ellipse.png?raw=true",
    // No default: undocs ships no logo of its own. `generateAppConfig` fills
    // this in only when the docs project actually has one (see app-config.ts);
    // otherwise every logo site (header, footer badge, favicon) renders nothing.
    // `logo` is the URL (the favicon's only usable form); `logoSvg` is the same
    // mark's MARKUP, set only for a project's own detected `icon.svg` so
    // `AppLogo` can inline it. An author-supplied `logo` gets no `logoSvg`.
    logo: undefined,
    logoSvg: undefined,
    github: undefined,
    socials: {},
    banner: {},
    versions: [],
  },
  ui: {
    colors: {
      important: "violet",
      neutral: "neutral",
    },
    prose: {
      codeIcon: {
        ".config": "vscode-icons:file-type-config",
        "package.json": "vscode-icons:file-type-node",
        "tsconfig.json": "vscode-icons:file-type-tsconfig",
        ".npmrc": "vscode-icons:file-type-npm",
        ".editorconfig": "vscode-icons:file-type-editorconfig",
        ".eslintrc": "vscode-icons:file-type-eslint",
        ".eslintrc.cjs": "vscode-icons:file-type-eslint",
        ".eslintignore": "vscode-icons:file-type-eslint",
        ".gitignore": "vscode-icons:file-type-git",
        "yarn.lock": "vscode-icons:file-type-yarn",
        ".env": "vscode-icons:file-type-dotenv",
        ".env.example": "vscode-icons:file-type-dotenv",
        ".vscode/settings.json": "vscode-icons:file-type-vscode",
        ".nuxtrc": "vscode-icons:file-type-nuxt",
        ".nuxtignore": "vscode-icons:file-type-nuxt",
        "nuxt.config.ts": "vscode-icons:file-type-nuxt",
        "nuxt.schema.ts": "vscode-icons:file-type-nuxt",
        "nitro.config.ts": "vscode-icons:file-type-typescript",
        "vite.config.js": "i-logos-vitejs",
        "vite.config.mjs": "i-logos-vitejs",
        "vite.config.ts": "i-logos-vitejs",
        "tailwind.config.js": "vscode-icons:file-type-tailwind",
        "tailwind.config.ts": "vscode-icons:file-type-tailwind",
        ts: "vscode-icons:file-type-typescript",
        tsx: "vscode-icons:file-type-typescript",
        mjs: "vscode-icons:file-type-js",
        cjs: "vscode-icons:file-type-js",
        js: "vscode-icons:file-type-js",
        jsx: "vscode-icons:file-type-js",
        md: "vscode-icons:file-type-markdown",
        py: "vscode-icons:file-type-python",
        ico: "vscode-icons:file-type-favicon",
        npm: "vscode-icons:file-type-npm",
        pnpm: "vscode-icons:file-type-pnpm",
        npx: "vscode-icons:file-type-npm",
        yarn: "vscode-icons:file-type-yarn",
        bun: "vscode-icons:file-type-bun",
        node: "vscode-icons:file-type-node",
        deno: "vscode-icons:file-type-deno",
        upm: "undocs:upm",
        upx: "undocs:upm",
        vlt: "vscode-icons:file-type-vlt2",
        vlx: "vscode-icons:file-type-vlt2",
        yml: "vscode-icons:file-type-yaml",
        terminal: "i-lucide-terminal",
      },
    },
  },
});
