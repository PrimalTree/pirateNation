import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const routes = [
  "app/api/admin/sync-games/route.ts",
  "app/api/admin/update-schedule/route.ts",
  "app/api/cron/fetchScores/route.ts",
  "app/api/donate/checkout/route.ts",
  "app/api/donate/donate/confirm/route.ts",
  "app/api/donate/donate/log/route.ts",
  "app/api/donate/donate/paypal/record/route.ts",
  "app/api/donate/donate/paypal/route.ts",
  "app/api/donate/record/route.ts"
];
for (const route of routes) {
  test(route + ' is unavailable without side effects', async () => {
    const source = await readFile(new URL('../' + route, import.meta.url), 'utf8');
    const expected = "// Offline review candidate: intentionally no side effects.\nexport async function POST() {\n  return Response.json({ error: \"Temporarily unavailable\" }, { status: 503, headers: { \"Cache-Control\": \"no-store\" } });\n}\n";
    assert.equal(source, expected);
    const mod = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
    for (const body of ['', '{"synthetic":true}']) {
      const response = await mod.POST(new Request('https://example.invalid/', {method:'POST',body}));
      assert.equal(response.status, 503);
      assert.equal(response.headers.get('cache-control'), 'no-store');
      assert.deepEqual(await response.json(), {error:'Temporarily unavailable'});
    }
  });
}
test('candidate deployment configuration has no cron and disables Git deployments', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.equal(config.git.deploymentEnabled, false);
  assert.equal(config.crons, undefined);
});
