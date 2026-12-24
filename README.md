# dagger

Reusable Dagger modules, mono-repo style: one directory per tool or
technology under `modules/`, each with its own `dagger-module.toml`,
versioned by repo tag. This repository is home (commit.billie.codes,
did:plc:budm5i65xzjhahlb57v6t5yd); the GitHub mirror
([PurpleBooth/dagger](https://github.com/PurpleBooth/dagger)) exists only
because dagger's module resolver needs a go-gettable host — it installs
a module directory pinned by tag from the mirror:

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/shfmt@v0.3.0
```

Modules that grow past gluing installed modules — own tests, reuse across
workspaces — move here; everything consumer-specific stays in the
consuming repo's `.dagger/modules/`. Authoring SDK is Dang by default.
See [docs/MAP.md](docs/MAP.md) for the system map and
[docs/adr/](docs/adr/) for the decisions behind it.

The modules carry no test code of their own. The e2e module
(`.dagger/modules/e2e`) is the test runner: one bad and one clean
fixture per tool under `testdata/`, the bad one must fail the tool's
check, the clean one must pass — dagger/prettier's pattern. The
root `dagger.toml` carves consumer-facing checks out of the in-repo
surface with `check.skip` (this repo is not itself a Rust project);
consumers wire the same modules without skips. The mirror's sync
workflow runs the whole surface after every sync.

## Modules

| Module | Checks it provides | Notes |
| --- | --- | --- |
| [rust](modules/rust) | `fmt` · `clippy` · `test` · `deny` | cargo caches in `rust-cargo-*` volumes, shared across consumers |
| [cog](modules/cog) | `check` | conventional commits over the history the checkout brings |
| [gitleaks](modules/gitleaks) | `scan` | depth owned by the checkout, one command serves tip and full-history gates |
| [shfmt](modules/shfmt) | `fmt` | |
| [vale](modules/vale) | `md` · `rust-comments` | scope via repo's `.vale/paths` (falls back to tracked `*.md`) + its own `.vale.ini` |
