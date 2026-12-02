// Short announcement links: /p/<li|x|bs>/<slug> and /t/<li|x|bs>/<slug> redirect to the page with its utm_source.
// Nothing to maintain per post: the slug is read from the path. 302, never cached, so a page can still be fixed or renamed.
const NETWORK = { li: 'linkedin', x: 'x', bs: 'bluesky' };
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SECTION = { p: 'posts', t: 'talks' };

export function shortRedirect(request, letter) {
  const url = new URL(request.url);
  const [, , code, slug, ...rest] = url.pathname.split('/');
  const network = NETWORK[code];
  if (!network || !slug || !SLUG.test(slug) || rest.some(Boolean)) return new Response('Not found', { status: 404 });
  const to = new URL(`/${SECTION[letter]}/${slug}/`, url.origin);
  to.searchParams.set('utm_source', network);
  return new Response(null, { status: 302, headers: { Location: to.toString(), 'Cache-Control': 'no-store' } });
}
