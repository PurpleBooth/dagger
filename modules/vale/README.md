# vale

Lint prose in markdown and Rust comments — vale scoped by the repo's
own `.vale.ini` (styles path, rule sets, alert level all live there;
this module only drives the binary). Two checks:

- `md` runs vale over the markdown files listed in `.vale/paths`
  (one path per line, workspace-root relative) or, when that file is
  absent, over every tracked `*.md` (`git ls-files`, so .gitignore
  applies).
- `rust-comments` extracts `//`, `///` and `//!` comments from every
  tracked `*.rs` file into paragraph text and runs vale over the
  result — sentence-level rules see the joined paragraphs, output
  addresses the real file names. Skips silently in repos without
  Rust sources.

Scopes are repo-owned on purpose: a mono-repo-wide default lints
changelogs, vendored style READMEs and everything else you never
asked to gate.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/vale@v0.8.0
```

## Check surface

```console
$ dagger check -m vale md
$ dagger check -m vale rustComments
```

vale is pinned at 3.26.0, digest-verified per architecture.
