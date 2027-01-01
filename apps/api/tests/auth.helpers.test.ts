import test from "node:test";
import assert from "node:assert/strict";

process.env.DATABASE_URL ??= "mysql://test:test@127.0.0.1:3306/test";
const { hashSessionToken, readCookie } = await import("../src/shared/auth.js");

test("session token hashes are deterministic and one-way shaped", () => {
  const hash = hashSessionToken("opaque-secret");
  assert.equal(hash.length, 64);
  assert.equal(hash, hashSessionToken("opaque-secret"));
  assert.notEqual(hash, "opaque-secret");
});

test("cookie reader extracts only the requested cookie", () => {
  assert.equal(readCookie("other=x; bizcomply_session=abc%2Fdef; flag=y", "bizcomply_session"), "abc/def");
  assert.equal(readCookie("other=x", "bizcomply_session"), undefined);
  assert.equal(readCookie(undefined, "bizcomply_session"), undefined);
});

test("cookie reader rejects malformed encoding", () => {
  assert.equal(readCookie("bizcomply_session=%E0%A4%A", "bizcomply_session"), undefined);
});
