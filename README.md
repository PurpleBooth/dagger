# dagger

Reusable Dagger modules, mono-repo style: one directory per module under
`modules/`, each with its own `dagger-module.toml`, versioned by repo tag.
This repository is home (commit.billie.codes,
did:plc:budm5i65xzjhahlb57v6t5yd); the GitHub mirror
([PurpleBooth/dagger](https://github.com/PurpleBooth/dagger)) exists only
because dagger's module resolver needs a go-gettable host — it installs
a module directory pinned by tag from the mirror:

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/leaflog-ci@v0.1.0
```

Modules that grow past gluing installed modules — own tests, reuse across
workspaces — move here; everything simpler stays in the consuming repo's
`.dagger/modules/`. Authoring SDK is Dang by default.

## Modules

| Module | Checks it provides | First version |
| --- | --- | --- |
| [leaflog-ci](modules/leaflog-ci) | Leaflog's CI gates as `dagger check` entries | v0.1.0 |
