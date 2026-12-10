# Prime Shell Boilerplate Cleanup Plan

**Purpose:** Turn Prime Shell into a lean, reusable desktop starter for future applications.
**Baseline:** `main` at `c64b834` (2026-12-10).
**Execution:** One phase per pull request, with user review before each merge.
**Current status:** Plan only; no application functionality has been removed or refactored.

## Target outcome

A new application should be able to start from a clear, branded Prime Shell foundation without inheriting document-analysis or text-utility product behavior. The foundation should retain the proven desktop shell, Fluent design system, native security boundary, settings, and build/test path. Python and release capabilities should be selectable rather than mandatory where practical.

## Phases

### 0. Baseline and decisions — current phase

- Record this plan on a dedicated branch.
- Preserve the current `main` baseline and clean working tree.
- Use the existing architecture and ADRs as constraints; do not redesign the stack.
- Confirm the core / optional / example classification before moving or deleting code.

**Exit:** Plan reviewed and approved. No source functionality changed.

### 1. Repository map and ownership

- Produce a concise inventory of production code, examples, optional integrations, generated files, tests, and historical records.
- Trace each major capability to its real consumer and build/test entry point.
- Identify stale documentation and CI checks against the current repository, not old roadmap claims.
- Decide the canonical starter application and the role of Text Studio as an example/second consumer.

**Exit:** Every tracked area has an explicit keep, consolidate, optionalize, archive, or remove decision.

### 2. Establish the minimal starter

- Keep one canonical starter application with branding and app identity supplied by its manifest.
- Keep the reusable shell, Fluent theme/tokens, navigation/layout, settings, native intent boundary, and least-privilege Tauri configuration.
- Keep Text Studio temporarily as a second consumer until shared-code consolidation is verified.
- Keep document-analysis and text-utility as example feature implementations, not mandatory starter functionality.
- Do not weaken Rust authorization or the existing security model.

**Exit:** A clean starter can build and launch without either sample feature being required.

### 3. Remove duplication safely

- Compare the two applications and map identical versus app-specific files.
- Consolidate shared frontend shell code behind the existing app-shell boundary only where two real consumers prove the API.
- Consolidate duplicated Rust/native code only after selecting a buildable shared-crate or single-source arrangement.
- Remove copied files only after both consumers build and tests prove behavior is unchanged.
- Avoid creating a broad UI framework or public plugin SDK.

**Exit:** One authoritative implementation for shared behavior; both example consumers still build during the transition.

### 4. Make integrations optional

- Keep the Python sidecar as an optional capability/profile for applications that need domain computation.
- Keep the bounded protocol, Rust operation registry, process containment, and contract validation when the sidecar profile is enabled.
- Review diagnostics and updater code separately: retain minimal local diagnostics/security essentials; make release/update machinery opt-in where it is not required by every app.
- Keep network denied by default and production capabilities least-privileged.

**Exit:** The minimal app does not require Python or updater services; the optional sidecar profile remains testable.

### 5. Reduce historical material and CI noise

- Retain the three current authority documents, relevant ADRs, concise setup/security/release guidance, and useful evidence.
- Move completed work-package prompts, handoff manifests, duplicate reports, source snapshots, scratch directories, and stale inventories out of the active repository; preserve useful evidence in an external archive before removal.
- Keep one maintained CI baseline; fold still-relevant checks into it before retiring historical work-package workflows.
- Keep signing workflow only as a clearly manual release operation if it remains supported.
- Remove generated build output and local-only directories from version control; ensure ignore rules cover them.

**Exit:** Repository documentation and workflows describe the current template, not the historical implementation programme.

### 6. Prove the template

- Create a fresh branded sample from the documented starter workflow in a clean directory.
- Verify dependency installation, typecheck, lint, tests, production build, and Windows Tauri launch.
- Verify that the optional Python profile can still be enabled and passes protocol/packaging checks.
- Verify no sample product names, app IDs, paths, or capabilities leak into the new sample.
- Update the README with the short quickstart and supported capability choices.

**Exit:** A second application can be started without editing Prime Shell internals; the repository is clean and its claims are verified.

## Initial classification

| Area | Initial decision |
|---|---|
| React, TypeScript, Vite, Fluent UI, Tauri 2, Rust | Keep |
| Shell layout, theme/tokens, accessibility, navigation | Keep |
| Settings, single-instance behavior, native intent and security boundary | Keep |
| JSON Schema contracts and focused fixtures | Keep; remove spike-only operations when no longer needed |
| Feature registry | Keep only the proven static contribution contract |
| Python sidecar and packaging | Optional profile; retain tested implementation |
| Document analysis and text utility | Examples, not mandatory core features |
| Diagnostics | Keep a minimal local, privacy-preserving capability; review scope |
| Updater/signing/notarization | Optional release tooling, not mandatory app runtime |
| Text Studio | Temporary second consumer/example until consolidation is proven |
| Historical prompts, snapshots, scratch and duplicate reports | Archive, then remove from active repository |
| CI | Keep concise baseline and necessary platform/release checks; retire obsolete work-package workflows after migration |

## Guardrails

- No bulk deletion or broad rewrite.
- No direct commits or pushes to `main`.
- One focused branch/PR per phase; stop for explicit user approval before merging.
- Before deleting anything, identify its consumers and preserve required evidence.
- Run relevant tests/builds after each meaningful change.
- Do not claim cross-platform support without current platform evidence.
- Keep the user-facing conversation concise; put necessary detail in this plan and focused PR descriptions.

## First implementation task after plan approval

Complete Phase 1: repository map and ownership. Deliver a file/folder-level disposition list and a proposed target tree. Do not remove or refactor source code in that phase.
