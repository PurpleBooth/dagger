# cucumber

Gherkin features over the shared [playwright] runner, following the
tools-first ADR: one module per tool, no test code in the interface.

[playwright]: https://github.com/dagger/playwright

## Install

In the module that owns the stack, import the module and call it:

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/playwright-bdd@vX.Y.Z
```

```dang
  """
  Generate the specs into the workspace (run it standalone for local
  specs and editor support).
  """
  generate: Workspace! {
    PlaywrightBdd
      .new(ws: self.src, path: "e2e", baseCtr: self.e2eBase)
      .generate
  }

  """
  Run the BDD suite.
  """
  e2e: Void! @check {
    PlaywrightBdd
      .new(
        ws: self.src,
        path: "e2e",
        baseCtr: self.e2eBase,
        service: self.start,
      )
      .test
  }
```

## Check surface

| check | runs |
|---|---|
| `test` | install deps, `npx bddgen`, run the generated specs through the playwright module |

`generate` is the public seam over the first half: same install and
bddgen, returning the workspace with the specs merged in — use it
standalone or as the base for custom runners.

## Consumer contract

The consumer's `playwright.config.ts` calls `defineBddConfig()` and
assigns its returned `testDir` to the config, so Playwright discovers
the generated specs:

```ts
import { defineConfig } from "@playwright/test"
import { defineBddConfig } from "playwright-bdd"

const testDir = defineBddConfig({
  featuresRoot: "features",
  steps: "src/**/*.steps.ts",
  outputDir: ".features-gen",
})

export default defineConfig({
  testDir,
  // ...
})
```

and `package.json` carries `playwright-bdd` as a devDependency — the
module installs the project's dependencies through the [playwright]
module's canonical install (npm, pnpm, yarn or bun, detected from the
`packageManager` field or the lockfile, with warm package caches).

A red feature (no matching step definitions yet) fails at generation:
playwright-bdd's default `missingSteps` is `fail-on-gen`.

Generated specs land in `outputDir` (default `.features-gen`) relative
to the config file; gitignore it and strip it from the workspace. The
module generates fresh every run and strips the target before merging the
tree back, so a feature deleted without its generated spec cannot ride
through.

## Settings

| setting | default | meaning |
|---|---|---|
| `ws` | — | workspace with the config, features and steps |
| `path` | `.` | project directory holding `playwright.config.ts` |
| `outputDir` | `.features-gen` | where bddgen writes, relative to the config; must match `defineBddConfig` |
| `baseCtr` | null | base container override (the playwright module derives the image otherwise) |
| `service` | null | service under test, bound as `serviceHostname` |
| `serviceHostname` | `frontend` | hostname the service is bound as |
| `environment` | `[]` | env vars for the test containers, `KEY=VALUE` |
| `args` | `[]` | extra `playwright test` arguments |
| `reporters` | `["list"]` | Playwright reporters |
| `shards` | `1` | parallel shards |
| `setup` | `[]` | shell commands after install, before bddgen — and again in the delegated run |

All runner settings pass through to the [playwright] module unchanged —
see its README for their semantics.
