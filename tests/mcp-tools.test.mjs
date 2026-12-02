import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { handleMessage } from "../plugins/esg-commitment-audit/server.mjs";

process.env.ICS_PRODUCT = "esg";
process.env.ICS_AUDIT_API_KEY = "esg_live_test_key";
process.env.ICS_AUDIT_API_URL = "https://audit.example.test";

const auditTools = new Set(["audit_document", "audit_text"]);
const expectedAnnotations = {
  readOnlyHint: false,
  destructiveHint: false,
  idempotentHint: false,
  openWorldHint: true,
};

test.afterEach(() => {
  delete globalThis.fetch;
});

test("hosted audit tools declare complete interaction annotations", async () => {
  const response = await handleMessage({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/list",
  });
  const hostedAudits = response.result.tools.filter((tool) =>
    auditTools.has(tool.name),
  );

  assert.equal(hostedAudits.length, 2);
  for (const tool of hostedAudits) {
    assert.deepEqual(tool.annotations, expectedAnnotations);
  }
});

test("plugin manifest matches the served MCP version", async () => {
  const manifestPath = path.resolve(
    import.meta.dirname,
    "../plugins/esg-commitment-audit/.codex-plugin/plugin.json",
  );
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  const response = await handleMessage({
    jsonrpc: "2.0",
    id: 2,
    method: "initialize",
    params: { protocolVersion: "2025-06-18" },
  });

  assert.equal(response.result.serverInfo.name, "esg-commitment-audit");
  assert.equal(response.result.serverInfo.version, manifest.version);
});

test("audit_text proves the annotations match hosted side effects", async () => {
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), method: options.method });
    if (String(url).endsWith("/v1/account")) {
      return Response.json({
        plan: "founding-team",
        allowed_audit_modes: ["commitment", "recursive-freedom"],
      });
    }
    return Response.json(
      { id: "job_annotation_test", status: "queued" },
      { status: 202 },
    );
  };

  const response = await handleMessage({
    jsonrpc: "2.0",
    id: 3,
    method: "tools/call",
    params: {
      name: "audit_text",
      arguments: { text: "We commit to net zero by 2030." },
    },
  });

  assert.equal(response.result.isError, false);
  assert.deepEqual(
    requests.map((request) => request.method),
    ["GET", "POST"],
  );
  assert.match(requests[0].url, /\/v1\/account$/);
  assert.match(requests[1].url, /\/v1\/audits$/);
});
