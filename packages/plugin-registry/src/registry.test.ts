import { describe, expect, it } from "vitest";
import { PluginRegistry } from "./registry.js";
const manifest = (id: string, dependencies: string[] = []) => ({ manifestVersion: "1.0", id, name: `Plugin ${id}`, version: "1.0.0", type: "agent", description: "A test plugin used to verify registry behavior.", capabilities: [], dependencies, permissions: [], enabled: true });
describe("PluginRegistry", () => {
  it("registers and retrieves a valid manifest", () => { const registry = new PluginRegistry(); registry.register(manifest("copywriter")); expect(registry.get("copywriter").name).toBe("Plugin copywriter"); });
  it("rejects duplicate plugin IDs", () => { const registry = new PluginRegistry(); registry.register(manifest("copywriter")); expect(() => registry.register(manifest("copywriter"))).toThrow("already registered"); });
  it("rejects invalid manifests", () => { const registry = new PluginRegistry(); expect(() => registry.register({ id: "Bad ID" })).toThrow("id:"); });
  it("rejects missing dependencies", () => { const registry = new PluginRegistry(); registry.register(manifest("art-director", ["missing-plugin"])); expect(() => registry.validateDependencies()).toThrow("requires missing dependency"); });
  it("returns deterministic dependency-first ordering", () => { const registry = new PluginRegistry(); registry.register(manifest("art-director", ["content-strategist"])); registry.register(manifest("content-strategist")); expect(registry.topologicalOrder().map(plugin => plugin.id)).toEqual(["content-strategist", "art-director"]); });
  it("detects dependency cycles", () => { const registry = new PluginRegistry(); registry.register(manifest("art-director", ["copywriter"])); registry.register(manifest("copywriter", ["art-director"])); expect(() => registry.validateDependencies()).toThrow("Dependency cycle detected"); });
});
