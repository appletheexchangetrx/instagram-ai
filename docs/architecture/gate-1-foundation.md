# Gate 1 — Monorepo Foundation

## Scope
- pnpm workspace and strict TypeScript baseline
- shared Plugin SDK contracts
- versioned JSON plugin manifest specification
- runtime manifest validation with Zod
- deterministic plugin registry with dependency validation and topological ordering
- unit tests for manifest validation and registry behavior

## Package boundaries
- `@instagram-ai/plugin-sdk`: contracts, manifest schema, lifecycle types
- `@instagram-ai/plugin-registry`: registration, lookup, dependency and cycle checks
- `@instagram-ai/plugin-<role>`: role-specific plugin package and manifest

## Runtime rules
1. Plugin IDs are stable kebab-case identifiers.
2. A plugin must validate before registration.
3. Duplicate IDs and missing dependencies are rejected.
4. Dependency cycles are rejected.
5. Registry ordering is deterministic.
6. Registry does not execute plugins; orchestration and execution are later gates.
7. Plugin permissions are declarative and default-deny.
8. No plugin receives Instagram publishing permission in Gate 1.

## Verification
Run `pnpm install`, `pnpm check`, and `pnpm build` in a Node.js 22+ environment. Commit the generated pnpm lockfile after dependency resolution.

## Explicit exclusions
No Supabase schema, migrations, storage buckets, Edge Functions, Instagram API, AI provider integration, publishing workflow, or deployment is included in Gate 1.
