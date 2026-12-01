import { PluginManifestSchema, type PluginManifest } from "@instagram-ai/plugin-sdk";
import { PluginRegistryError } from "./errors.js";

export class PluginRegistry {
  private readonly manifests = new Map<string, PluginManifest>();
  register(input: unknown): PluginManifest {
    const parsed = PluginManifestSchema.safeParse(input);
    if (!parsed.success) throw new PluginRegistryError(parsed.error.issues.map(issue => `${issue.path.join(".")}: ${issue.message}`).join("; "), "INVALID_MANIFEST");
    const manifest = parsed.data;
    if (this.manifests.has(manifest.id)) throw new PluginRegistryError(`Plugin already registered: ${manifest.id}`, "DUPLICATE_PLUGIN");
    this.manifests.set(manifest.id, manifest); return manifest;
  }
  get(id: string): PluginManifest {
    const manifest = this.manifests.get(id);
    if (!manifest) throw new PluginRegistryError(`Plugin not found: ${id}`, "PLUGIN_NOT_FOUND");
    return manifest;
  }
  has(id: string): boolean { return this.manifests.has(id); }
  list(options: { enabledOnly?: boolean } = {}): PluginManifest[] {
    return [...this.manifests.values()].filter(plugin => !options.enabledOnly || plugin.enabled).sort((a,b) => a.id.localeCompare(b.id));
  }
  validateDependencies(): void {
    for (const plugin of this.manifests.values()) for (const dependency of plugin.dependencies) {
      if (!this.manifests.has(dependency)) throw new PluginRegistryError(`Plugin ${plugin.id} requires missing dependency ${dependency}`, "MISSING_DEPENDENCY");
    }
    this.topologicalOrder();
  }
  topologicalOrder(): PluginManifest[] {
    const visiting = new Set<string>(); const visited = new Set<string>(); const ordered: PluginManifest[] = [];
    const visit = (id: string, chain: string[]) => {
      if (visiting.has(id)) throw new PluginRegistryError(`Dependency cycle detected: ${[...chain,id].join(" -> ")}`, "DEPENDENCY_CYCLE");
      if (visited.has(id)) return;
      const plugin = this.manifests.get(id);
      if (!plugin) throw new PluginRegistryError(`Missing dependency: ${id}`, "MISSING_DEPENDENCY");
      visiting.add(id);
      for (const dependency of [...plugin.dependencies].sort()) visit(dependency, [...chain,id]);
      visiting.delete(id); visited.add(id); ordered.push(plugin);
    };
    for (const id of [...this.manifests.keys()].sort()) visit(id, []);
    return ordered;
  }
  snapshot() { return { plugins: this.list(), generatedAt: new Date().toISOString() }; }
}
