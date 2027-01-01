# 0009 — the registry module

## Status

Accepted (2027-01-01).

## Context

The migration moves every repo's CI to weft, and weft workers run
dagger. Dagger builds OCI images and pushes them; the fleet's registry
(Harbour) needs an identity to push to, cosign needs keys to sign with,
and every consumer needs to verify those signatures without trusting
the builder. Until now each repo carried its own copy of that plumbing
—or skipped signing entirely.

## Decision

`modules/registry` is one module that owns the push-sign-verify loop:

- `publish` pushes an image to the registry; `publishLocal` binds a
  `registry.Service` (a seeded `registry:2` container) instead, so
  checks and tests run the same code with no network.
- `sign` attaches a cosign signature; `attest` an in-toto provenance
  attestation. Both work on digest, never on tag, so what is signed is
  what was pushed.
- `verify`, `verifyAttestation` and `sbom` are what consumers call.
  They accept a `registry.Service` too, which keeps the workspace
  checks hermetic.
- `scan` runs trivy and harvests CVE ids into a `.trivyignore` in the
  source directory — scanning is a policy decision of the calling
  repo, not a hard gate in the module.

cosign is the distroless static binary pinned by digest; syft and
trivy are pinned by version. All three run as direct argv, no shell.

Consumers pin the module tag (`registry-v0.1.0` and up) in their
`dagger.toml`. The registry address and cosign material come from
weft's common secret pool (`REGISTRY_HOST`, `REGISTRY_USERNAME`,
`REGISTRY_PASSWORD`, `COSIGN_PRIVATE_KEY`, `COSIGN_PASSWORD`,
`COSIGN_PUBLIC_KEY`), injected only into trusted workflows, so no repo
carries them and no untrusted PR can read them.

## Consequences

- Signing stops being per-repo work; repos that only build images can
  adopt it by adding one module reference and no secrets of their own.
- The negative paths are checked: the e2e walk signs, tampers, and
  fails verification the way a consumer would experience it.
- `scan` writing `.trivyignore` means scan state lives in the repo;
  a fresh repo scans clean, an audited repo stays audited.
