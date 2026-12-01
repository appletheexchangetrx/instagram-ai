export class PluginRegistryError extends Error {
  constructor(message: string, readonly code: "INVALID_MANIFEST" | "DUPLICATE_PLUGIN" | "MISSING_DEPENDENCY" | "DEPENDENCY_CYCLE" | "PLUGIN_NOT_FOUND") {
    super(message); this.name = "PluginRegistryError";
  }
}
