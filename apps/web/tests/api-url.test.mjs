import test from "node:test";
import assert from "node:assert/strict";
import { normalizeApiOrigin } from "../src/lib/api/url.mjs";

test("normalizes trailing slashes and paths to an API origin", () => {
  assert.equal(normalizeApiOrigin("https://api.example.com/"), "https://api.example.com");
  assert.equal(normalizeApiOrigin("https://api.example.com/base/"), "https://api.example.com");
});

test("rejects missing and unsafe API origins", () => {
  assert.throws(() => normalizeApiOrigin(undefined), /not configured/);
  assert.throws(() => normalizeApiOrigin("javascript:alert(1)"), /HTTP or HTTPS/);
  assert.throws(() => normalizeApiOrigin("https://user:pass@example.com"), /without credentials/);
});
