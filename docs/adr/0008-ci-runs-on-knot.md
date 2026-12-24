# 0008 — CI runs on the knot

## Status

Accepted (2026-12-25) — supersedes 0004.

## Context

0004 put the workspace checks on the mirror's GitHub runners because
the knot had no runner. It has one now: every other repo in the fleet
(tangled workflows, microvm + docker) already runs its dagger checks
and releases there, and the mirror-side gate had the 0004 defect —
broken modules reached the knot before tests saw them, and the sync
workflow needed a separately-scoped PAT just to carry its own changes.

## Decision

`.tangled/workflows/ci.yml` runs on the knot for every push to main:
the Dagger CLI is extracted from the pinned engine image, `dagger
check` runs the workspace surface, and — when the tip is not a bump
commit — cog 7.0.0 (pinned, sha256-verified, the same install the cog
module uses in its containers) bumps changed packages, signs the
version commit with the repo's ssh key, and pushes tags back to the
knot. The mirror job in `sync-mirror.yml` keeps only the sync; the
`tests` job is gone.

## Consequences

- Checks gate the push that carries them again: the knot itself goes
  red on a broken module, before consumers can install a tag from it.
- Releases need a `PUSH_SSH_KEY` secret on the knot repo (the bump
  commit is ssh-signed and pushed over the knot's ssh git protocol).
- The mirror needs no CI permissions beyond the sync's contents write;
  CHECKOUT_TOKEN is still required for syncs that carry workflow-file
  changes.
- dl.dagger.io's tarball outage no longer matters: the CLI comes from
  the engine image itself, one artifact, exact pin.
