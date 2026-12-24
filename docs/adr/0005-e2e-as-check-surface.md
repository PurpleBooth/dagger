# 0005 — E2E as the check surface

## Status

Accepted

## Context

Each tool module originally shipped its own `selftest` check — an
executable contract with inline fixtures. Two problems surfaced once
the modules were wired into the workspace:

- The fixtures duplicated what an end-to-end test needs anyway, and
  they lived inside the tools' interfaces, which are supposed to stay
  pure tool surface.
- `dagger check` over the whole workspace instantiates every module
  with the current workspace, so consumer-facing checks (`Rust.clippy`
  and friends) ran against a repository that is not a Rust project
  and had no way to pass.

[dagger/prettier](https://github.com/dagger/prettier) solved the
test-runner half of the same shape: an `e2e` module is the test
runner and fixtures sit under `testdata/`. Carving the per-module
checks out of surfaces where they cannot apply — `check.skip` in the
root `dagger.toml` — is this repository's extension of the pattern.

## Decision

- `testdata/` owns the fixtures: one `bad/` and one `clean/` case per
  tool, each with whatever the tool needs (commit messages, config
  templates, sources). Fixtures that need a git history get one at
  runtime from the e2e helpers, reading `message.txt` from the
  fixture itself.
- The `e2e` module (native `dagger-module.toml` + `dang.toml`
  imports of the five tool modules) holds every cross-module
  assertion: the bad fixture must fail, the clean one must pass.
  Negative assertions use prettier's `run`/`failure` helpers.
- Tool modules expose only consumer-facing checks; no test code in
  their interfaces.
- The root `dagger.toml` uses `check.skip` on every check that
  cannot apply to this repository — the tools repo is not itself a
  Rust project, and the testdata fixtures deliberately carry
  violations a repo-wide run would flag (that file holds the list).
  Consumers wire the same modules without skips. Checks that
  genuinely audit this repository (`Cog.check`, `Gitleaks.scan`)
  stay in the surface as self-checks.
- The mirror CI (ADR 0004) runs `dagger check` — the surface *is*
  the self-test.

## Consequences

- Behavior is asserted in exactly one place (e2e), against real
  fixtures, including the must-fail contracts.
- `dagger check` is green in the tools repo and meaningful in
  consumers: same modules, different `check.skip` shaping.
- e2e depends on every tool module, so the surface exercises the
  dependency graph as installed — the dang.toml import list is the
  consumer roster.
