import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { PluginRegistry } from "./registry.js";
const pluginIds = ["creative-director","content-strategist","art-director","product-photographer","copywriter","social-media-analyst"];
const registry = new PluginRegistry();
for (const id of pluginIds) {
  const path = resolve(process.cwd(), "../../plugins", id, "plugin.json");
  const manifest: unknown = JSON.parse(await readFile(path, "utf8"));
  registry.register(manifest);
}
registry.validateDependencies();
console.log(`Validated ${registry.list().length} plugin manifests.`);
