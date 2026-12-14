import { afterEach, describe, expect, it, vi } from "vitest";

// `server-only` throws outside a React Server environment; stub it for tests.
vi.mock("server-only", () => ({}));

import { createAdminClient } from "./server";

describe("createAdminClient", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("throws a clear error when SUPABASE_URL is missing", () => {
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
    expect(() => createAdminClient()).toThrow(/SUPABASE_URL/);
  });

  it("throws a clear error when SUPABASE_SECRET_KEY is missing", () => {
    vi.stubEnv("SUPABASE_URL", "http://localhost:54321");
    vi.stubEnv("SUPABASE_SECRET_KEY", "");
    expect(() => createAdminClient()).toThrow(/SUPABASE_SECRET_KEY/);
  });

  it("returns a client when both are set", () => {
    vi.stubEnv("SUPABASE_URL", "http://localhost:54321");
    vi.stubEnv("SUPABASE_SECRET_KEY", "test-key");
    expect(createAdminClient()).toHaveProperty("from");
  });
});
