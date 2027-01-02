# registry

Container registry security and release operations:

- `publish` / `publishExtraTags`: publish single- or multi-arch images and extra tags (`latest`, `sha-<rev>`).
- `sign` / `signLocal` / `verify` / `verifyLocal`: key-based Cosign signing and Rekor verification (supports optional `cosignPassword` for encrypted keys).
- `attest` / `attestLocal`: CycloneDX SBOM generation via Syft + Cosign SBOM attestation (supports optional `cosignPassword`).
- `scan` / `scanLocal`: Trivy vulnerability scan over a remote or service-bound ref (supports optional `.trivyignore` `ignoreFile` and `ignoreCves`).

Credentials for the house Harbor live in weft's common secret store (`REGISTRY_HOST`, `REGISTRY_USERNAME`, `REGISTRY_PASSWORD`, `COSIGN_PRIVATE_KEY`, `COSIGN_PUBLIC_KEY`, `COSIGN_PASSWORD`).
