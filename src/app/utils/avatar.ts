/**
 * Ask the image host for an avatar close to the size it is rendered at.
 *
 * GitHub and Open Collective serve originals of 460px and up by default, which
 * can weigh several hundred KB each, for boxes of 32 to 80px. `px` is the
 * rendered CSS size; twice that is requested so it stays sharp on 2x screens.
 * URLs on any other host are returned unchanged.
 */
export function resizeAvatar(src: string, px: number): string {
  const size = String(px * 2);
  if (src.startsWith("https://avatars.githubusercontent.com/")) {
    const url = new URL(src);
    url.searchParams.set("s", size);
    return url.href;
  }
  if (/^https:\/\/github\.com\/[^/?#]+\.png$/.test(src)) {
    return `${src}?size=${size}`;
  }
  if (src.startsWith("https://images.opencollective.com/")) {
    return src.replace(/\/\d+\.png$/, `/${size}.png`);
  }
  return src;
}
