# 0003 — Repo-wide release tags

## Status

Accepted

## Context

Releases could be tagged per module (`rust-v0.1.0`) or repo-wide
(`v0.3.0`). Per-module tags maximise independence; repo-wide tags
minimise ceremony.

## Decision

Repo-wide tags. A tag cuts the whole `modules/` tree; consumers pin
`modules/<name>@vX.Y.Z` from that cut.

## Consequences

- One number to cut, one place to look up what a pin resolved to.
- Modules evolve together: a leaflog-shaped removal (v0.3.0) and a
  selftest addition land in the same release. If a tool module
  churns while another stays stable, the unaffected consumer never
  notices — it stays on its old pin until it chooses to move.
- Revisit when independent consumers make one module's churn block
  another's release cadence.
