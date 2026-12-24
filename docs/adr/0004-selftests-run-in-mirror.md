# 0004 — Selftests run in the mirror

## Status

Accepted

## Context

Every module ships a `selftest` check (an executable contract:
fixtures that must fail, clean sources that must pass). Where do
they run? The knot (commit.billie.codes) has no CI runner for this
repo, and the Dagger engine needs a container runtime on the
machine driving it. The mirror's GitHub runners have one (they
already run the sync job).

## Decision

The sync workflow's second job runs every module's selftest on the
mirror immediately after a successful sync. Tests gate the mirror —
not the push to the knot.

## Consequences

- A broken module reaches the knot before tests see it; the mirror
  goes red and stays red until fixed, and no consumer installs a
  broken release unless it also force-pushes the knot past a red
  mirror deliberately.
- The knot cannot be pre-push gated for modules until it gains a
  runner with a container runtime; revisit then (see MAP, expected
  next).
- Consumers keep their own gate: CI that installs a tag gets exactly
  that tag's behavior, selftest or not.
