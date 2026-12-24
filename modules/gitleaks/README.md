# gitleaks

Scan for leaked secrets — gitleaks over the git history, one command
for both shapes (`gitleaks git --verbose --redact .`). The scan range
is owned by the checkout, never by the module.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/gitleaks@v0.8.0
```

## Check surface

```console
$ dagger check -m gitleaks scan
```

The workspace's `.git` is part of the mounted source, so the checkout
depth on your CI runner decides the scan range — `fetch-depth: 0` for
the full-history gate, a shallow clone for a tip-only scan. gitleaks
is pinned at 8.30.1, digest-verified per architecture.
