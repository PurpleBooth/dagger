# 0006 — All modules native

## Status

Accepted

## Context

The five tool modules were hand-written before this workspace
registered the Dang SDK, so they carry the legacy module manifest:
`engineVersion` plus a `[runtime]` section in
`dagger-module.toml`, with no sibling `dang.toml`. Only `e2e` —
written later, against the SDK — used the native form: a name-only
manifest plus a `dang.toml` pinning the Dang language version and
the Dagger API version. The dang SDK guide documents the native
manifest as the current form and `[runtime]` as the compatibility
shape, convertible by regeneration.

Both forms run on the same built-in interpreter, so the split was
invisible — until it wasn't: two module forms in one workspace, and
no workspace-level generated-files gate (`dagger check
--generated=true`) because the SDK that owns that gate was never
registered.

## Decision

- Register the SDK in the root `dagger.toml`
  (`[modules.dang-sdk]` + `[sdks.dang]`), which adds
  `WorkspaceSDK.generate.stale` to the default check surface —
  the guide's generated-files gate, without any generated files
  to drift.
- Convert the five tool modules to the native form by hand:
  name-only `dagger-module.toml`, sibling `dang.toml` with
  `dang = "2.5"` and `[imports.Dagger] dagger =
  "v1.0.0-beta.34"` (matching `e2e`, the CLI, the mirror CI pin,
  and consumer pins).
- Keep hand-writing the modules. The SDK's generator manages only
  modules it created (`WorkspaceSDK.generate` reports "no changes
  to apply" here); nothing about these modules needs it.

## Consequences

- One module form across the workspace; new modules copy the
  `e2e` shape (manifest + `dang.toml`) and work unconverted.
- `dagger check --generated=true` joins the surface; the mirror
  CI's plain `dagger check` already includes generated checks by
  default.
- The engine bump path is now uniform: the API pin lives in each
  `dang.toml` instead of each manifest's `engineVersion`.
- After hand-editing module manifests, rerun `dagger check` and
  read only the final summary and exit code: e2e's must-fail
  contracts print their fixtures' expected failures as nested ✘
  blocks under passing parent checks (bad-message commits,
  planted secrets, clippy violations), which reads like a real
  failure at a glance.
- Consumers pinning `@v0.4.0` are unaffected: legacy and native
  forms are wire-compatible, so no consumer action and no new tag
  is forced by this change.
