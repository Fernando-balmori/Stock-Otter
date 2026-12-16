const assert = require('node:assert/strict');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { after, before, test } = require('node:test');

let server;
let baseUrl;

before(async () => {
  const port = 35000 + Math.floor(Math.random() * 20000);
  baseUrl = 'http://127.0.0.1:' + port;
  server = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], {
    cwd: path.join(__dirname, '..'),
    env: { ...process.env, PORT: String(port), TWELVE_DATA_API_KEY: '' },
    stdio: 'ignore'
  });

  let ready = false;
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null) throw new Error('Market data server exited before starting.');
    try {
      const response = await fetch(baseUrl + '/');
      if (response.status === 200) {
        ready = true;
        break;
      }
    } catch (_) {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (!ready) throw new Error('Market data server did not start in time.');
});

after(() => {
  if (server && server.exitCode === null) server.kill();
});

test('serves the dashboard with safe response headers', async () => {
  const response = await fetch(baseUrl + '/');
  const html = await response.text();
  assert.equal(response.status, 200);
  assert.match(html, /Stock Otter/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(response.headers.get('x-frame-options'), 'SAMEORIGIN');
});

test('rejects invalid market symbols', async () => {
  const response = await fetch(baseUrl + '/api/quote?symbol=bad%20symbol');
  const body = await response.json();
  assert.equal(response.status, 400);
  assert.equal(body.message, 'Invalid symbol');
});

test('rejects unknown API routes', async () => {
  const response = await fetch(baseUrl + '/api/unknown?symbol=AAPL');
  assert.equal(response.status, 404);
});

test('allows only GET requests to API routes', async () => {
  const response = await fetch(baseUrl + '/api/quote?symbol=AAPL', { method: 'POST' });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET');
});

test('rate limits repeated history requests before contacting the provider', async () => {
  const statuses = [];
  for (let i = 0; i < 9; i++) {
    const response = await fetch(baseUrl + '/api/history?symbol=AAPL');
    statuses.push(response.status);
  }
  assert.deepEqual(statuses.slice(0, 8), Array(8).fill(502));
  assert.equal(statuses[8], 429);
});
