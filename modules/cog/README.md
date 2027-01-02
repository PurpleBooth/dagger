# cog

Conventional-commit verification and automated SSH-signed releases
using cocogitto 7.0.0 (pinned release tarball, sha256-verified).

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/cog@cog-v0.3.0
```

## Checks and functions

- `check` (`@check`) — runs `cog check --ignore-merge-commits` over
  the repository history.
- `bump` / `bumpAll` — local `cog bump --auto` for a mono-repo
  package or the whole repository.
- `bumpRelease` — full fleet release flow: installs SSH key and pinned
  `known_hosts`, restores files omitted by Dagger mounts, fetches tags
  and re-attaches `branch`, skips cleanly when `HEAD` is already
  tagged, runs `cog bump --auto`, verifies the new `HEAD` carries a
  valid SSH-signed tag, and pushes branch and tags.
