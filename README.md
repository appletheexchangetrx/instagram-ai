# Instagram AI — Apple The Exchange TRX

Plugin-based multi-agent Instagram content system for Apple The Exchange TRX.

## Current milestone: Gate 1 — Foundation

Implemented on branch `gate-1/foundation`:
- pnpm monorepo workspace and strict TypeScript baseline
- Plugin SDK contracts and lifecycle/result types
- Versioned plugin manifest specification (JSON Schema + Zod runtime validation)
- Plugin registry with duplicate, dependency and cycle validation
- Six initial AI role manifests
- Unit tests and GitHub Actions validation workflow

## Repository layout

- `packages/plugin-sdk`: shared contracts and manifest schema
- `packages/plugin-registry`: plugin registration and dependency graph
- `plugins/*/plugin.json`: six AI role manifests
- `docs/architecture`: architecture and gate specifications

## Development

Requirements: Node.js 22+, pnpm 10.

```sh
pnpm install
pnpm check
pnpm build
```

The `check` command builds packages, typechecks, runs tests and validates all six plugin manifests.

## Safety boundaries

Gate 1 does not connect to Supabase or Instagram. No database migrations, storage buckets, API credentials, publishing operations or deployment are included. Publishing permission is not granted to any AI role.
