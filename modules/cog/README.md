# cog

Check commit messages follow conventional commits — cocogitto's
`cog check --ignore-merge-commits` over the full git history. Merge
commits are skipped on purpose: their default messages are not
conventional and carry no intent.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/cog@v0.8.0
```

## Check surface

```console
$ dagger check -m cog check
```

The history is the input: the workspace's `.git` is part of the mounted
source, so the checkout depth on your CI runner decides the range —
`fetch-depth: 0` for the full-history gate, a shallow clone for a
tip-only lint. cocogitto is pinned at 7.0.0, digest-verified per
architecture.

## Mono-repo releases

The repo's `cog.toml` declares every module under `modules/` as a
package, so releases are per-module:

```console
$ dagger call -m cog bump --package rust    # one module: tag rust-v<x.y.z>
$ dagger call -m cog bump-all               # every changed module + a global tag
```

Package tags look like `rust-v0.8.2`; consumers pin them in their
`dagger.toml` (`rust@rust-v0.8.2`). `cog bump --auto` only bumps
packages whose path gained conventional commits since their last
package tag, and also cuts a global tag for the repo as a whole.
