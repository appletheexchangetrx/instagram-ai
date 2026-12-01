import { z } from "zod";
const kebabCaseId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const semver = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
export const PluginManifestSchema = z.object({
  manifestVersion: z.literal("1.0"),
  id: z.string().regex(kebabCaseId, "id must be kebab-case"),
  name: z.string().min(3).max(100),
  version: z.string().regex(semver, "version must follow semantic versioning"),
  type: z.enum(["agent", "system", "integration"]),
  description: z.string().min(10).max(500),
  entrypoint: z.string().min(1).default("./src/index.js"),
  capabilities: z.array(z.string().regex(kebabCaseId)).default([]),
  dependencies: z.array(z.string().regex(kebabCaseId)).default([]),
  permissions: z.array(z.enum(["read:brand-assets", "read:product-data", "create:content", "create:media", "review:content", "read:analytics", "publish:instagram"])).default([]),
  enabled: z.boolean().default(true)
}).strict().superRefine((manifest, ctx) => {
  if (manifest.dependencies.includes(manifest.id)) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["dependencies"], message: "A plugin cannot depend on itself" });
  if (new Set(manifest.dependencies).size !== manifest.dependencies.length) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["dependencies"], message: "Dependencies must be unique" });
  if (new Set(manifest.capabilities).size !== manifest.capabilities.length) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["capabilities"], message: "Capabilities must be unique" });
  if (manifest.type === "agent" && manifest.permissions.includes("publish:instagram")) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["permissions"], message: "AI agents cannot receive Instagram publishing permission" });
});
export function validatePluginManifest(input: unknown) { return PluginManifestSchema.safeParse(input); }
