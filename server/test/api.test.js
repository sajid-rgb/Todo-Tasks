import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://localhost:${server.address().port}/api`;
});
after(() => server.close());

async function call(method, path, body, raw) {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: raw ?? (body === undefined ? undefined : JSON.stringify(body)),
  });
  const text = await res.text();
  return { status: res.status, type: res.headers.get('content-type'), body: text ? JSON.parse(text) : null };
}

test('create, list newest first, filter, patch, delete', async () => {
  const a = await call('POST', '/tasks', { title: 'First', priority: 'low' });
  assert.equal(a.status, 201);
  assert.equal(a.body.status, 'todo');
  assert.ok(a.body.id && a.body.created_at);

  await new Promise((r) => setTimeout(r, 5));
  const b = await call('POST', '/tasks', { title: 'Second', priority: 'high' });
  assert.equal(b.status, 201);

  const list = await call('GET', '/tasks');
  assert.equal(list.status, 200);
  assert.deepEqual(list.body.map((t) => t.title), ['Second', 'First']);

  const p = await call('PATCH', `/tasks/${a.body.id}`, { status: 'done' });
  assert.equal(p.status, 200);
  assert.equal(p.body.status, 'done');

  assert.deepEqual((await call('GET', '/tasks?status=done')).body.map((t) => t.id), [a.body.id]);
  assert.deepEqual((await call('GET', '/tasks?status=todo')).body.map((t) => t.id), [b.body.id]);

  const d = await call('DELETE', `/tasks/${a.body.id}`);
  assert.equal(d.status, 204);
  assert.equal((await call('DELETE', `/tasks/${a.body.id}`)).status, 404);
});

test('validation errors are 400 JSON', async () => {
  const cases = [
    [{ priority: 'low' }, 'Title is required'],
    [{ title: '   ', priority: 'low' }, 'Title is required'],
    [{ title: 123, priority: 'low' }, 'Title must be a string'],
    [{ title: 'x'.repeat(1001), priority: 'low' }, 'Title must be at most 1000 characters'],
    [{ title: 'ok', priority: 'urgent' }, 'Priority must be low, medium or high'],
    [{ title: 'ok' }, 'Priority must be low, medium or high'],
    [[1, 2], 'Request body must be a JSON object'],
  ];
  for (const [body, error] of cases) {
    const r = await call('POST', '/tasks', body);
    assert.equal(r.status, 400, JSON.stringify(body));
    assert.match(r.type, /json/);
    assert.deepEqual(r.body, { error });
  }
  assert.equal((await call('POST', '/tasks', { title: 'x'.repeat(1000), priority: 'medium' })).status, 201);

  const bad = await call('POST', '/tasks', undefined, '{bad json');
  assert.equal(bad.status, 400);
  assert.deepEqual(bad.body, { error: 'Request body must be valid JSON' });

  assert.equal((await call('GET', '/tasks?status=nope')).status, 400);

  const t = await call('POST', '/tasks', { title: 'patch me', priority: 'low' });
  assert.equal((await call('PATCH', `/tasks/${t.body.id}`, { status: 'finished' })).status, 400);
  assert.equal((await call('PATCH', `/tasks/${t.body.id}`, null, 'null')).status, 400);
});

test('missing tasks and routes are 404 JSON', async () => {
  for (const [m, p] of [['PATCH', '/tasks/9999'], ['DELETE', '/tasks/9999'], ['DELETE', '/tasks/abc'], ['GET', '/nope']]) {
    const r = await call(m, p, m === 'PATCH' ? { status: 'done' } : undefined);
    assert.equal(r.status, 404, `${m} ${p}`);
    assert.ok(r.body.error);
  }
});
