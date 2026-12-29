/**
 * Convert a route between the English and Luganda URL namespaces.
 * The page path is preserved; query strings and hashes are handled by the router.
 */
export function toLocalePathname(pathname, locale) {
  const englishPath = pathname === '/lg' || pathname === '/lg/'
    ? '/'
    : pathname.startsWith('/lg/')
      ? pathname.slice(3)
      : pathname;

  if (locale === 'lg') {
    return englishPath === '/' ? '/lg' : `/lg${englishPath}`;
  }

  return englishPath || '/';
}
