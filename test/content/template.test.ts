import { describe, it, expect } from "vitest";
import { fileURLToPath } from "node:url";
import { buildIndex } from "../../src/server/content/builder.ts";
import type { MarkNode } from "../../src/server/content/types.ts";

// Internal link targets of the rendered page. Code blocks hold plain strings,
// so the syntax examples they quote are not collected.
function internalLinks(nodes: MarkNode[]): string[] {
  return nodes.flatMap((node) => {
    if (!Array.isArray(node)) return [];
    const [, props, ...children] = node;
    const href = props.to || props.href;
    const own = typeof href === "string" && href.startsWith("/") ? [href] : [];
    return [...own, ...internalLinks(children)];
  });
}

describe("starter template", () => {
  // `undocs build` fails on any internal link the prerender crawler gets a 404 for.
  it("only links to pages it ships", async () => {
    const dir = fileURLToPath(new URL("../../template", import.meta.url));
    const index = await buildIndex({ dir });
    const links = index.pages.flatMap((page) => internalLinks(page.body.value));
    expect(links).toContain("/another");
    expect(links.filter((path) => !index.byPath.has(path))).toEqual([]);
  }, 60_000);
});
