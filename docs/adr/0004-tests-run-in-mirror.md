# 0004 — Tests run in the mirror

## Status

Superseded by 0008 — CI runs on the knot (2026-12-25): the knot
gained a runner, and the workspace checks moved there.

## Context

The modules' tests — the workspace check surface, an end-to-end
suite over testdata/ fixtures (ADR 0005) — need the Dagger engine,
and the engine needs a container runtime on the machine driving it.
The knot (commit.billie.codes) has no CI runner. The mirror's
GitHub runners have one (they already run the sync job).

## Decision

The sync workflow's second job runs `dagger check` — the whole
workspace check surface — on the mirror immediately after a
successful sync. Tests gate the mirror, not the push to the knot.

## Consequences

- A broken module reaches the knot before tests see it; the mirror
  goes red and stays red until fixed, and no consumer installs a
  broken release unless it also force-pushes the knot past a red
  mirror deliberately.
- The knot cannot be pre-push gated until it gains a runner with a
  container runtime; revisit then (see MAP, expected next).
- Consumers keep their own gate: CI that installs a tag gets exactly
  that tag's behavior, test surface or not.
