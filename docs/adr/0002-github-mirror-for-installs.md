# 0002 — GitHub mirror for installs

## Status

Accepted

## Context

Dagger's module resolver installs from go-gettable hosts: it
discovers repos via the `?go-get=1` meta-tag convention, which
github.com serves natively. commit.billie.codes serves
content-addressed repos (did:plc:...) and does not serve those meta
tags, so `dagger module install commit.billie.codes/...` cannot
resolve.

## Decision

The knot repo stays the source of truth (pushes, releases, history).
A read-only GitHub mirror (PurpleBooth/dagger) is force-synced from
it (daily + dispatch); workspaces install from the mirror pinned by
tag.

## Consequences

- Consumers keep go-gettable, tag-pinned installs.
- The mirror must always converge to the knot — a diverging mirror
  is a defect, never a fork to reconcile; the sync force-fetches and
  force-pushes (moved tag objects included).
- Mirror-side CI (the sync workflow) is where repo tests run, since
  the knot has no runner (see 0004).
