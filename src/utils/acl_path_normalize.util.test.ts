import { describe, expect, it } from "vitest";
import { normalizeAclPath } from "./acl_path_normalize.util.js";

describe("normalizeAclPath", () => {
  it("replaces UUID segments with :id", () => {
    expect(
      normalizeAclPath("/events/123e4567-e89b-12d3-a456-426614174000/publish")
    ).toBe("/events/:id/publish");
  });

  it("removes trailing slashes", () => {
    expect(normalizeAclPath("/favorites/")).toBe("/favorites");
  });
});
