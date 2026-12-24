# 0007 — Skip mechanisms

## Status

Accepted

## Context

The workspace holds one module per tool; not every repo that
registers the workspace uses every tool. The rust module already
shipped both sides of the problem: the root `dagger.toml` uses
`check.skip` to drop rows this repo can't run, while the module's
`leptosToolVersion` sentinel skips leptos functions when a consumer
never configures them. The helm-unit, keycloak and docker modules
then grew a third shape — a settings row feeding a module sentinel —
which turned out to break under `dagger check -m <module>`:
`-m` instantiates the module with constructor defaults and never
applies repo settings, so `dagger check -m docker build` failed red
in a repo configured to build no image, while the same wiring looked
green on the default surface. Three skip mechanisms with different
reach, no recorded rule for choosing between them.

## Decision

Two mechanisms, picked by where the "doesn't apply" lives:

- **The repo can't use the tool** → `check.skip` in the root
  `dagger.toml`. Static, honored under every invocation form
  (`dagger check`, `check -m`, `dag://`), and the incumbent knob
  (rust, shfmt, vale).
- **The workspace may or may not configure the tool** → a
  module-side config sentinel: a constructor setting whose empty
  value means "unconfigured", making the optional checks skip (or
  optional values raise a contract error — see `rust.leptos`,
  `docker.image`). Consumers flip it in their own wiring; skip
  contracts are asserted in e2e, since the tools repo's own surface
  statically drops those rows.

Settings rows are not a skip mechanism. A `[modules.x.settings]`
block configures behavior for the default surface only; it must
never be the sole thing standing between a check and a red failure.

## Consequences

- New optional modules (just, trunk, cosign) copy the sentinel
  shape and register their repo-side rows with `check.skip`.
- `dagger check -m <module> <check>` in a repo that doesn't use the
  tool reports "no checks matched" instead of failing.
- The default check surface no longer shows skip rows for
  repo-inapplicable tools; the e2e module carries the proof that the
  sentinel path works.
