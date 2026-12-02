import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequest as posts } from '../functions/p/[[path]].js';
import { onRequest as talks } from '../functions/t/[[path]].js';

const go = (fn, path) => fn({ request: new Request('https://damianflynn.com' + path) });

test('post short links redirect to the page with the network as utm_source', async () => {
  for (const [code, net] of [['li', 'linkedin'], ['x', 'x'], ['bs', 'bluesky']]) {
    const r = await go(posts, `/p/${code}/comments-without-a-comment-system`);
    assert.equal(r.status, 302);
    assert.equal(r.headers.get('Location'), `https://damianflynn.com/posts/comments-without-a-comment-system/?utm_source=${net}`);
    assert.equal(r.headers.get('Cache-Control'), 'no-store');
  }
});
test('talk short links go to /talks/, a trailing slash is fine', async () => {
  const r = await go(talks, '/t/li/agents-need-an-identity/');
  assert.equal(r.headers.get('Location'), 'https://damianflynn.com/talks/agents-need-an-identity/?utm_source=linkedin');
});
test('unknown network, bad slug, missing slug and extra segments are 404', async () => {
  for (const p of ['/p/fb/a-b', '/p/li/', '/p/li', '/p/li/Bad_Slug', '/p/li/a/b', '/p/li/..%2Fx', '/p/li/a--b']) assert.equal((await go(posts, p)).status, 404, p);
});
