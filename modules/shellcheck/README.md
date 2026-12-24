# shell

shellcheck — shell script linting across the workspace, as a fleet
module.

## What it checks

| check | runs |
|---|---|
| `Shellcheck.check` | shellcheck v0.11.0 over every shell script in the workspace: `.sh`/`.bash` by extension, plus extensionless files whose first line carries the `#!` magic for a shell interpreter (sh, bash, dash, zsh, ash, mksh). `.git/` is skipped. Nothing to lint passes. |
| `Shellcheck.workflowSteps` | every `.steps[].command` of `.tangled/workflows/*.yml` extracted to a file and shellchecked as bash — the runner executes each step as its own `bash -lc` without errexit. A repo without tangled workflows passes. |

`fixAll` has no counterpart here: shellcheck reports, it does not
rewrite. Fix findings by hand.

## Usage

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/shell@shell-vX.Y.Z
```

```dang
  """
  Lint the repo's shell scripts and workflow steps.
  """
  shellCheck: Void! @check {
    Shellcheck.new(ws: self.src).check
  }
```

## Notes

- The binary is a pinned, sha256-verified release asset (x86_64 and
  aarch64), so linting is reproducible across runners.
- Findings use shellcheck's defaults; `-x` follows sourced files.
