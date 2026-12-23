import { describe, expect, it } from "vitest";
import { resizeAvatar } from "../../src/app/utils/avatar.ts";

describe("resizeAvatar", () => {
  it("requests twice the rendered size from GitHub and keeps the other params", () => {
    expect(resizeAvatar("https://avatars.githubusercontent.com/u/1?u=abc&v=4", 32)).toBe(
      "https://avatars.githubusercontent.com/u/1?u=abc&v=4&s=64",
    );
    expect(resizeAvatar("https://avatars.githubusercontent.com/u/1?s=460&v=4", 32)).toBe(
      "https://avatars.githubusercontent.com/u/1?s=64&v=4",
    );
  });

  it("resizes github.com/<user>.png", () => {
    expect(resizeAvatar("https://github.com/pi0.png", 48)).toBe(
      "https://github.com/pi0.png?size=96",
    );
  });

  it("resizes Open Collective images", () => {
    expect(resizeAvatar("https://images.opencollective.com/a/1/avatar/460.png", 44)).toBe(
      "https://images.opencollective.com/a/1/avatar/88.png",
    );
  });

  it("leaves other hosts and local paths alone", () => {
    for (const src of ["https://example.com/logo.svg", "/logo.png", "https://github.com/a/b.png"]) {
      expect(resizeAvatar(src, 32)).toBe(src);
    }
  });
});
