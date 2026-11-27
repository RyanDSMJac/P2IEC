const assert = require("node:assert/strict");
const { createServer } = require("node:http");
const app = require("../src/app");

async function requestJson(baseUrl, pathname) {
  const response = await fetch(`${baseUrl}${pathname}`);
  const body = await response.json();
  return { status: response.status, body };
}

async function runSmokeTest() {
  const server = createServer(app);

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.removeListener("error", reject);
      resolve();
    });
  });

  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    const health = await requestJson(baseUrl, "/health");
    assert.equal(health.status, 200);
    assert.equal(health.body.status, "ok");
    assert.equal(health.body.application, "LAB40");

    const features = await requestJson(baseUrl, "/api/features");
    assert.equal(features.status, 200);
    assert.equal(features.body.total, 40);
    assert.ok(Array.isArray(features.body.items));

    console.info("Smoke test OK: /health e /api/features tao respondendo como esperado.");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

runSmokeTest().catch((error) => {
  console.error("Falha no smoke test:", error);
  process.exitCode = 1;
});