import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { handleMessage } from "../plugins/esg-commitment-audit/server.mjs";

process.env.ICS_PRODUCT = "esg";
process.env.ICS_AUDIT_API_KEY = "esg_live_test_key";
process.env.ICS_AUDIT_API_URL = "https://audit.example.test";

const hostedAuditTools = new Set(["audit_document", "audit_text"]);
const mitArbiterTools = new Set([
  "assess_mit_arbiter_bundle",
  "compare_mit_arbiter_bundles",
  "run_mit_arbiter_pressure_tests",
  "get_mit_arbiter_capabilities",
]);

test("hosted audit tools declare complete interaction annotations", async () => {
  const response = await handleMessage({
    jsonrpc: "2.0",
    id: 1,
    method: "tools/list",
  });
  const hostedAudits = response.result.tools.filter((tool) =>
    hostedAuditTools.has(tool.name),
  );

  assert.equal(hostedAudits.length, 2);
  for (const tool of hostedAudits) {
    assert.deepEqual(tool.annotations, {
      readOnlyHint: false,
      destructiveHint: false,
      idempotentHint: false,
      openWorldHint: true,
    });
  }
});

test("MIT-Arbiter tools remain local and read-only", async () => {
  const response = await handleMessage({
    jsonrpc: "2.0",
    id: 2,
    method: "tools/list",
  });
  const tools = response.result.tools.filter((tool) =>
    mitArbiterTools.has(tool.name),
  );

  assert.equal(tools.length, 4);
  for (const tool of tools) {
    assert.deepEqual(tool.annotations, {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    });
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
    id: 3,
    method: "initialize",
    params: { protocolVersion: "2025-06-18" },
  });

  assert.equal(response.result.serverInfo.name, "esg-commitment-audit");
  assert.equal(response.result.serverInfo.version, manifest.version);
});
