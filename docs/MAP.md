# MAP

One page on what this system is, how it flows, and where the stores
live. Review this map with every change that grows the system; the
ADRs in [adr/](adr/) record the decisions.

## Components

```
knot mono-repo (this repo, source of truth)
├── modules/                     one directory per tool/technology
│   ├── rust/                    Rust.fmt · Rust.clippy · Rust.test · Rust.deny · Rust.selftest
│   ├── cog/                     Cog.check · Cog.selftest
│   ├── gitleaks/                Gitleaks.scan · Gitleaks.selftest
│   ├── shfmt/                   Shfmt.fmt · Shfmt.selftest
│   └── vale/                    Vale.md · Vale.rust-comments · Vale.selftest
└── .github/workflows/sync-mirror.yml   knot → mirror force-sync (daily + dispatch),
                                        then runs every module's selftest on the mirror

github.com/PurpleBooth/dagger   read-only mirror — exists because installs resolve
                                only go-gettable hosts; a diverging mirror is a
                                defect, not a fork to reconcile

consumers                       pin modules/<name>@<tag> in dagger.toml + dang wiring
(Leaflog, future repos)         and keep one in-repo glue module for the checks that
                                are consumer-shaped (their binary, their frontend,
                                their e2e stack)
```

## Data stores

| Store | What it holds | Owner |
| --- | --- | --- |
| repo tags (`vX.Y.Z`) | releases — repo-wide, not per-module | mono-repo |
| consumer `dagger.lock` | the exact pins a workspace resolves | consumers |
| consumer `.dagger/` | generated wiring + vendored module copies; committed, drift gated by the `generate` check | consumers |
| engine cache volumes (`rust-cargo-*`) | warm cargo dependency/target layers shared across consumers | the Dagger engine |

## Flow: push → CI

```mermaid
sequenceDiagram
    participant dev as push (consumer main)
    participant gh as consumer CI workflow
    participant eng as Dagger engine
    dev->>gh: push
    gh->>eng: dagger check -m rust fmt · -m cog check · -m gitleaks scan · -m vale md · -m <glue> <consumer checks>
    eng->>eng: each module builds its own tool container from the workspace dir
    eng-->>gh: per-check pass/fail, each with its own cache chain
```

Consumers install once (`dagger module install ...@vX.Y.Z` per tool
module), wire the dang scopes, and commit `dagger generate` output.

## Rationale

- **Tools-first**: one module per tool, not per consumer — a rust
  module serves every Rust repo, and consumer-specific shape (wasm
  builds, e2e stacks, prose scopes) stays in the consumer's glue
  module. See [adr/0001-tools-first-modules.md](adr/0001-tools-first-modules.md).
- **Mirror for installs**: the resolver needs go-gettable hosts; the
  knot serves content-addressed repos without ?go-get=1. See
  [adr/0002-github-mirror-for-installs.md](adr/0002-github-mirror-for-installs.md).
- **Repo-wide release tags**: modules evolve together and there is
  one consumer roster to keep honest; per-module tags buy nothing
  yet. See [adr/0003-repo-wide-release-tags.md](adr/0003-repo-wide-release-tags.md).
- **Selftests run on the mirror**: the knot has no CI runner, and
  module selftests need a container runtime for the Dagger engine —
  the mirror's GitHub runners have one. Tests therefore gate the
  mirror (post-sync), never pre-push. See
  [adr/0004-selftests-run-in-mirror.md](adr/0004-selftests-run-in-mirror.md).

## Expected next

- More tool modules as real consumers appear (a generic `just`
  module, `trunk`, `cosign`...). Extract when a second repo wants the
  check, not before.
- If the knot gains a runner with a container runtime, move selftests
  pre-push and retire ADR 0004's trade-off.
