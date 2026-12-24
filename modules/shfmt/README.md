# shfmt

Check shell script formatting — mvdan's shfmt over every shell script
it finds in the workspace.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/shfmt@v0.8.0
```

## Check surface

```console
$ dagger check -m shfmt fmt
```

`fmt` runs `shfmt -d` over the workspace; a diff means unformatted
shell scripts and a red check. shfmt is pinned at
`mvdan/shfmt:v3.15.0-alpine`.
