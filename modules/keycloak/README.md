# keycloak

Boot Keycloak with a test realm for OIDC integration tests. The realm
import is a directory whose `*.json` files are mounted at
`/opt/keycloak/data/import` and imported at boot (`KC start-dev
--import-realm`); pass an empty directory for no import at all.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/keycloak@v0.8.0
```

## Check surface

```console
$ dagger check -m keycloak smoke
```

`smoke` boots Keycloak in the probe container itself, polls the realm
discovery document over a raw `/dev/tcp` connection and surfaces
Keycloak's own boot log on failure — a broken import shows its cause
instead of a bare timeout.

## Service

`start` is the long-lived Keycloak service (`dagger start` brings it
up) with the realm import mounted. The image is pinned by digest (the
multi-arch index of the version tag); the JVM heap is capped absolute
(`-Xmx320m -XX:MaxMetaspaceSize=160m`) so the service fits
constrained engines. The admin password is plain-text on purpose:
this module is for throwaway test realms, never for a realm you care
about.
