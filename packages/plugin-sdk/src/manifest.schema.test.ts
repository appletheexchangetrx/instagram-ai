import { describe, expect, it } from "vitest";
import { validatePluginManifest } from "./manifest.schema.js";
const valid = { manifestVersion: "1.0", id: "copywriter", name: "AI Copywriter", version: "1.0.0", type: "agent", description: "Creates premium social media copy.", capabilities: ["caption-writing"], dependencies: [], permissions: ["create:content"], enabled: true };
describe("PluginManifestSchema", () => {
  it("accepts a valid manifest", () => { expect(validatePluginManifest(valid).success).toBe(true); });
  it("rejects non-kebab-case identifiers", () => { expect(validatePluginManifest({ ...valid, id: "Bad Plugin" }).success).toBe(false); });
  it("rejects invalid semantic versions", () => { expect(validatePluginManifest({ ...valid, version: "1.0" }).success).toBe(false); });
  it("accepts semantic version build metadata", () => { expect(validatePluginManifest({ ...valid, version: "1.0.0+build.12" }).success).toBe(true); });
  it("rejects self-dependencies", () => { expect(validatePluginManifest({ ...valid, dependencies: ["copywriter"] }).success).toBe(false); });
  it("rejects unknown manifest properties", () => { expect(validatePluginManifest({ ...valid, unexpected: true }).success).toBe(false); });
  it("prevents AI agents from receiving publishing permission", () => { expect(validatePluginManifest({ ...valid, permissions: ["publish:instagram"] }).success).toBe(false); });
});
