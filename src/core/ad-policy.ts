/** Pages with substantial editorial or data content that can host AdSense auto ads. */
export function hasPublisherContent(pathname: string): boolean {
  const path = (pathname.split(/[?#]/, 1)[0] ?? '/').replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return path === '/how-it-works' || path === '/compare' || /^\/guide\/[a-z0-9-]+$/.test(path);
}
