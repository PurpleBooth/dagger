# rust

Format, lint, test and audit Rust — `cargo fmt --all --check`,
`cargo clippy --workspace --all-targets -- -D warnings`,
`cargo test --workspace` and `cargo deny --workspace check` over the
whole workspace. The toolchain base floats within the rust major
release on purpose: a floating image catches stable drift in every
run instead of once a week. Cargo caches live in engine cache volumes
named `rust-cargo-*` so every consumer shares warm dependency and
target layers — point your own rust builds at the same volumes to
join the warmth.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/rust@v0.8.0
```

## Check surface

```console
$ dagger check -m rust fmt
$ dagger check -m rust clippy
$ dagger check -m rust test
$ dagger check -m rust deny
```

## Settings

Optional capabilities, off by default so plain rust workspaces see no
extra surface:

- `exclude` — top-level names stripped from the source directory
  before any toolchain call runs. Defaults to `["target"]` because
  builds run into `/target` via `CARGO_TARGET_DIR`, keeping local
  build output off the wire; pass a custom list to add `node_modules`
  or other ignored directories.
- `excludePackages` — workspace package names passed as `--exclude`
  to `clippy`, `test`, and `build` (e.g. a crate whose tests require a
  kernel feature the CI runner lacks).
- `excludeMembers` — workspace member directories removed from `/src`
  before cargo runs, so embedded cross-only crates never enter host
  workspace resolution.
- `extraComponents` — extra `rustup component add` targets installed
  after mounting `/src` when a repository pins an older channel in
  `rust-toolchain.toml`.
- `toolchain` — exposes the pre-warmed `rust:1-trixie` container
  (with `/src`, `CARGO_TARGET_DIR=/target`, and the shared
  `rust-cargo-*` `LOCKED` cache volumes) so repo-local CI modules can
  compose release hooks and custom steps on top of it.
- `workspaceBuild` — `@check` running `cargo build --workspace`
  (respecting `excludeMembers` and `excludePackages`).
- `audit` — `@check` running sha256-verified `cargo-audit` against
  the shared `cargo-advisory-dbs` cache volume (works without a
  `deny.toml`).
- `clippyTargets` — extra targets to clippy once each, e.g.
  `["wasm32-unknown-unknown"]` (supports `clippyTargetFeatures`,
  `clippyTargetNoDefaultFeatures`, `clippyTargetLib`,
  `clippyTargetPackages`, `clippyTargetAllTargets`).
- `leptosToolVersion` — unlocks the cargo-leptos build/serve plumbing
  (`rust.leptos`, `rust.build`, `rust.serve`)."wasm32-unknown-unknown"]`.
- `leptosToolVersion` — unlocks the cargo-leptos build/serve plumbing
  (`rust.leptos`, `rust.build`, `rust.serve`).
