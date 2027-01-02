# helm-oci

Digest-checked Helm 3.19.0 OCI chart workflow:

- `guard`: verify `Chart.yaml`'s `version` and `appVersion` match an expected tag.
- `package`: run `guard`, `helm lint`, and `helm package`, returning the packaged `.tgz` file.
- `pushOci`: run `package` and push the chart to `oci://<registry>/<repository>` via `helm push`.
