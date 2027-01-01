# dagger

Reusable [Dagger](https://docs.dagger.io) modules, written in Dang —
one module per tool, versioned together by repo tag.
Home is on [tangled](https://tangled.org/billie.codes/dagger); GitHub
([PurpleBooth/dagger](https://github.com/PurpleBooth/dagger)) mirrors it
because `dagger module install` needs a go-gettable host.

## Using a module

Install it pinned to a release tag:

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/shfmt@v0.6.1
```

Wire its settings in your repo's `dagger.toml`, then `dagger check`
runs it alongside your own checks.

## What's here

| Module | What it does |
| --- | --- |
| [rust](modules/rust) | Format, lint, test and audit Rust, with cargo caches shared across repos |
| [cog](modules/cog) | Check commit messages follow conventional commits |
| [gitleaks](modules/gitleaks) | Scan for leaked secrets |
| [shfmt](modules/shfmt) | Check shell script formatting |
| [shellcheck](modules/shellcheck) | Lint shell scripts and workflow steps |
| [vale](modules/vale) | Lint prose in markdown and Rust comments |
| [helm-unit](modules/helm-unit) | Run Helm unit tests on every chart it finds |
| [keycloak](modules/keycloak) | Boot Keycloak with a test realm for OIDC integration tests |
| [docker](modules/docker) | Build your container image as a CI check |
| [playwright-bdd](modules/playwright-bdd) | Gherkin features via playwright-bdd: generate, merge, then run on the playwright runner |
| [registry](modules/registry) | Push to the fleet registry, cosign, attest, SBOM, trivy-scan — or the whole loop against a local seeded registry |

Deeper detail: [docs/MAP.md](docs/MAP.md) (system map) and
[docs/adr/](docs/adr/) (decisions).
