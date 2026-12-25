import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(__dirname, "..");
const read = (path: string) => readFileSync(resolve(root, path), "utf8");

describe("public and role feature surfaces", () => {
  it("provides the public landing, request and tracking routes", () => {
    expect(existsSync(resolve(root, "src/app/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/request/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/track/page.tsx"))).toBe(true);
  });

  it("keeps clinical authorization as a human-supervised safety boundary", () => {
    const requestPage = read("src/app/request/page.tsx");
    expect(requestPage).toContain("does not independently authorize");
  });

  it("provides all three role dashboards", () => {
    expect(existsSync(resolve(root, "src/app/dashboard/admin/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/dashboard/donor/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/dashboard/requester/page.tsx"))).toBe(true);
  });

  it("provides core admin feature surfaces", () => {
    expect(existsSync(resolve(root, "src/app/dashboard/admin/request/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/dashboard/admin/inventory/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/dashboard/admin/donors/page.tsx"))).toBe(true);
    expect(existsSync(resolve(root, "src/app/dashboard/admin/analytics/page.tsx"))).toBe(true);
  });

  it("contains Supabase foundation and environment documentation", () => {
    expect(existsSync(resolve(root, "supabase/migrations/202612250001_foundation.sql"))).toBe(true);
    expect(existsSync(resolve(root, "lib/supabase/browser.ts"))).toBe(true);
    expect(existsSync(resolve(root, "lib/supabase/server.ts"))).toBe(true);
    expect(read(".env.example")).not.toContain("SUPABASE_SERVICE_ROLE_KEY=production");
  });

  it("contains agent workflow rules", () => {
    expect(read("AGENTS.md")).toContain("feature-by-feature");
    expect(read("AGENTS.md")).toContain("GitHub");
  });
});
