# MAP

One page on what this system is, how it flows, and where the stores
live. Review this map with every change that grows the system; the
ADRs in [adr/](adr/) record the decisions.

## Components

```
knot mono-repo (this repo, source of truth)
├── modules/                     one directory per tool/technology; pure tool
│   │                            surface, no test code in the interfaces
│   ├── rust/                    Rust.fmt · Rust.clippy · Rust.test · Rust.deny
│   ├── cog/                     Cog.check
│   ├── gitleaks/                Gitleaks.scan
│   ├── shfmt/                   Shfmt.fmt
│   ├── shellcheck/              Shellcheck.check · Shellcheck.workflowSteps
│   ├── vale/                    Vale.md · Vale.rust-comments
│   ├── helm-unit/               HelmUnit.charts — one unittest per discovered chart
│   ├── keycloak/                Keycloak.smoke — boot + realm import + discovery
│   │                            poll (skips when unconfigured); start (@up) for
│   │                            real use
│   ├── docker/                  Docker.image (the built container) · Docker.build
│   │                            (the CI gate; skips when no Dockerfile configured)
│   ├── registry/                Registry.publish · sign · attest · verify ·
│   │                            verifyAttestation · sbom · scan (+ *Local twins
│   │                            bound to a seeded registry.Service), e2e walks
│   │                            the whole push-sign-tamper-verify loop
│   └── playwright-bdd/           PlaywrightBdd.test — bddgen over the upstream
│                                playwright runner (generate, merge, delegate)
├── testdata/                    fixtures — one bad/ and one clean/ case per tool
│                                (sources, commit messages, config templates)
├── .dagger/modules/e2e/         the test runner: imports the tools, asserts
│                                bad fails + clean passes (prettier's pattern)
├── .tangled/workflows/ci.yml    knot CI: `dagger check` + cog bump release
└── .github/workflows/sync-mirror.yml   knot → mirror force-sync (daily + dispatch)

github.com/PurpleBooth/dagger   read-only install mirror (ADR 0002); divergence is
                                a defect, not a fork to reconcile

consumers                       pin modules/<name>@<tag> (ADR 0002); keep one
(Leaflog, future repos)         in-repo glue module for the consumer-shaped checks
                                (binary, frontend, e2e stack)
```

## Data stores

| Store | What it holds | Owner |
| --- | --- | --- |
| repo tags (`<module>-vX.Y.Z`) | releases — one per changed module (`cog bump --auto`); consumers pin these | mono-repo |
| `dagger.lock` | the exact pins a workspace resolves | every repo that wires the modules |
| consumer `.dagger/` | generated wiring + vendored module copies; committed, drift gated by the `generate` check | consumers |
| engine cache volumes (`rust-cargo-*`) | warm cargo dependency/target layers shared across consumers | the Dagger engine |

## Flow: push → CI

```mermaid
sequenceDiagram
    participant dev as push (consumer main)
    participant gh as consumer CI workflow
    participant eng as Dagger engine
    dev->>gh: push
    gh->>eng: dagger check -m rust fmt · -m keycloak smoke · … -m <glue> <consumer checks>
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
- **Tests run on the mirror**: the knot has no CI runner, and the
  check surface needs a container runtime for the Dagger engine —
  the mirror's GitHub runners have one. Tests therefore gate the
  mirror (post-sync), never pre-push. See
  [adr/0004-tests-run-in-mirror.md](adr/0004-tests-run-in-mirror.md).
- **E2E as the check surface**: tools stay pure tool surface; every
  cross-module assertion lives in `e2e` over testdata/ fixtures,
  with must-fail contracts, mirroring dagger/prettier's pattern.
  See [adr/0005-e2e-as-check-surface.md](adr/0005-e2e-as-check-surface.md).

- **All modules native**: every module uses the native manifest
  (name-only `dagger-module.toml` + `dang.toml` pinning Dang 2.5
  and the Dagger API), with the dang SDK registered so
  `WorkspaceSDK.generate.stale` guards generated files. See
  [adr/0006-all-modules-native.md](adr/0006-all-modules-native.md).

## Expected next

- More tool modules as real consumers appear (a generic `just`
  module, `trunk`, `cosign`...). Extract when a second repo wants the
  check, not before.
- If the knot gains a runner with a container runtime, move the
  check surface pre-push and retire ADR 0004's trade-off.
