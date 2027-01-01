import test from "node:test";
import assert from "node:assert/strict";

process.env.DATABASE_URL ??= "mysql://test:test@127.0.0.1:3306/test";
const { hasBusinessPermission, hasTenantPermission } = await import("../src/shared/authorization.js");

test("tenant role permissions are explicit", () => {
  assert.equal(hasTenantPermission("OWNER", "tenant.members.manage"), true);
  assert.equal(hasTenantPermission("MEMBER", "tenant.members.manage"), false);
  assert.equal(hasTenantPermission("CONSULTANT", "business.read"), false);
});

test("business grants do not inherit tenant-wide access", () => {
  assert.equal(hasBusinessPermission("REVIEWER", "business.read"), true);
  assert.equal(hasBusinessPermission("MEMBER", "business.update"), false);
  assert.equal(hasBusinessPermission("ADMIN", "business.update"), true);
});
