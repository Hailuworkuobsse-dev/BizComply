import test from "node:test";
import assert from "node:assert/strict";
import { searchEntriesSchema } from "../src/modules/classifications/classifications.schemas.js";

test("catalogue search applies bounded pagination defaults", () => {
  const parsed = searchEntriesSchema.parse({});
  assert.equal(parsed.page, 1);
  assert.equal(parsed.pageSize, 20);
  assert.equal(parsed.language, "en");
});

test("catalogue search rejects oversized pages", () => {
  assert.equal(searchEntriesSchema.safeParse({ pageSize: 101 }).success, false);
});

test("catalogue search rejects malformed parent identifiers", () => {
  assert.equal(searchEntriesSchema.safeParse({ parentId: "not-a-uuid" }).success, false);
});
