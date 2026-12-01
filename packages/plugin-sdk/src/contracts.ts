import type { z } from "zod";
import type { PluginManifestSchema } from "./manifest.schema.js";

export type PluginId = string & { readonly __brand: "PluginId" };
export type TaskId = string & { readonly __brand: "TaskId" };
export type PluginLifecycleStatus = "registered" | "loaded" | "running" | "completed" | "failed" | "disabled";
export type PluginPermission = "read:brand-assets" | "read:product-data" | "create:content" | "create:media" | "review:content" | "read:analytics" | "publish:instagram";
export type PluginManifest = z.infer<typeof PluginManifestSchema>;

export interface PluginContext<TInput = unknown> {
  readonly taskId: TaskId;
  readonly campaignId: string;
  readonly contentId: string;
  readonly brandId: string;
  readonly input: TInput;
  readonly requestedAt: string;
}
export interface PluginError { readonly code: string; readonly message: string; readonly retryable: boolean; }
export interface PluginResult<TOutput = unknown> {
  readonly pluginId: PluginId;
  readonly taskId: TaskId;
  readonly status: "completed" | "failed";
  readonly output?: TOutput;
  readonly errors: readonly PluginError[];
  readonly startedAt: string;
  readonly completedAt: string;
}
export interface AgentPlugin<TInput = unknown, TOutput = unknown> {
  readonly manifest: PluginManifest;
  execute(context: PluginContext<TInput>): Promise<PluginResult<TOutput>>;
}
export type ManifestValidationResult = { readonly success: true; readonly data: PluginManifest } | { readonly success: false; readonly issues: readonly string[] };
export interface PluginRegistrySnapshot { readonly plugins: readonly PluginManifest[]; readonly generatedAt: string; }
export type PluginManifestInput = z.input<typeof PluginManifestSchema>;
