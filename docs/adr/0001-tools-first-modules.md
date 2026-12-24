# 0001 — Tools-first modules

## Status

Accepted

## Context

The mono-repo started with a consumer-shaped module (`leaflog-ci`):
Leaflog's whole gate set, binary-backed, in one directory. The second
Rust repo would have vendored half of it by copy-paste, and every
gate improvement had to be re-applied per consumer.

## Decision

One module per tool or technology (`rust`, `cog`, `gitleaks`,
`shfmt`, `vale`), exposing the tool's checks (`dagger check -m rust
fmt`) plus a `selftest` contract. Consumer-specific shape — wasm
builds, e2e stacks, frontend builds, prose scopes — stays in the
consumer's own in-repo glue module, which may reuse the pipeline
binary as its engine.

## Consequences

- A new Rust repo gets fmt/clippy/test/deny by wiring five lines in
  dagger.toml.
- Semantics live in exactly one place: when the gate changes, the
  module changes and every consumer's next pin picks it up.
- Glue modules hold anything a generic tool cannot know: their
  binary, their fixture stacks, their file scopes.
