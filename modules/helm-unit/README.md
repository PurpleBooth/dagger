# helm-unit

Run Helm unit tests on every chart it finds — helm plus the
helm-unittest plugin, both pinned tarballs, digest-checked, no helm
repo/APK trust.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/helm-unit@v0.8.0
```

## Check surface

Each discovered chart gets a `unittest` row (a collection), addressed
through the charts collection's `get` the way a scoped `dag://` row
runs:

```console
$ dagger check 'HelmUnitChart.unittest'
```

## Settings

- `helmVersion`, `pluginVersion` — pinned helm (3.18.4) and
  helm-unittest (1.3.0) releases; override to move both.
- `exclude` — top-level names left out of chart discovery (vendored
  trees, generated output, fixture charts). Collection rows cannot be
  `check.skip`-ed — skip only reaches main-type checks — so pruning
  discovery is the way a workspace keeps its own testdata charts out
  of its surface.
