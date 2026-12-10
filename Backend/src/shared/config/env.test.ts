import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadEnvOrReport } from "./env.js";

describe("loadEnvOrReport", () => {
  it("reports missing DATABASE_URL and SESSION_SECRET", () => {
    const previousDb = process.env.DATABASE_URL;
    const previousSecret = process.env.SESSION_SECRET;
    delete process.env.DATABASE_URL;
    delete process.env.SESSION_SECRET;
    const result = loadEnvOrReport();
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.ok(result.missing.includes("DATABASE_URL"));
      assert.ok(result.missing.includes("SESSION_SECRET"));
    }
    if (previousDb !== undefined) process.env.DATABASE_URL = previousDb;
    if (previousSecret !== undefined) {
      process.env.SESSION_SECRET = previousSecret;
    }
  });
});
