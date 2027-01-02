# helm-unit

Run Helm chart linting, unit tests, and OCI chart publishing using
digest-checked upstream Helm and helm-unittest tarballs — no third-party
Helm image trust required.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/helm-unit@helm-unit-v0.2.0
```

## Check surface

Each discovered chart gets a `Charts` collection with two checks:

- `unittest` — runs `helm unittest .` (passes with a skip note when no
  `tests/*_test.yaml` suite exists).
- `lint` — runs `helm lint .`.

Address rows through the collection the way scoped `dag://` rows run:

```console
$ dagger check 'Chart.unittest' 'Chart.lint'
```

## Functions

- `pushOci` — runs `helm lint`, packages the chart at `chartPath`, logs
  in to `registry`, and pushes the `.tgz` to `oci://<registry>/<repository>`.
  Set `expectedTag` to also assert `version` and `appVersion` in
  `Chart.yaml` match the release tag before packaging.

## Settings

- `helmVersion`, `pluginVersion` — pinned helm (`3.19.0`) and
  helm-unittest (`1.3.0`) releases; override to move both.
- `exclude` — top-level names left out of chart discovery (vendored
  trees, generated output, fixture charts). Collection rows cannot be
  `check.skip`-ed — skip only reaches main-type checks — so pruning
  discovery is the way a workspace keeps its own testdata charts out
  of its surface.
