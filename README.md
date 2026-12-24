# dagger

Reusable Dagger modules, mono-repo style: one directory per module under
`modules/`, each with its own `dagger-module.toml`, versioned by repo tag.
Workspaces install a module directory pinned by tag:

```console
$ dagger module install https://commit.billie.codes/did:plc:budm5i65xzjhahlb57v6t5yd/modules/leaflog-ci@v0.1.0
```

Modules that grow past gluing installed modules — own tests, reuse across
workspaces — move here; everything simpler stays in the consuming repo's
`.dagger/modules/`. Authoring SDK is Dang by default.

## Modules

| Module | Checks it provides | First version |
| --- | --- | --- |
| [leaflog-ci](modules/leaflog-ci) | Leaflog's CI gates as `dagger check` entries | v0.1.0 |
