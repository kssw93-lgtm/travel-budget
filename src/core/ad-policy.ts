/** Substantive editorial/data pages, including the home page's rendered price examples and FAQ. */
export function hasPublisherContent(pathname: string): boolean {
  const path = (pathname.split(/[?#]/, 1)[0] ?? '/').replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return (
    path === '/' ||
    path === '/how-it-works' ||
    path === '/compare' ||
    /^\/guide\/[a-z0-9-]+$/.test(path) ||
    /^\/articles\/[a-z0-9-]+$/.test(path)
  );
}
