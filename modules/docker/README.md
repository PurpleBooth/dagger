# docker

Build your container image as a CI check. `image` is the built
container — consumers mount it, run it, export it; `build` is the
gate: evaluating the image runs the build, so a Dockerfile that does
not build is a red check without any extra plumbing. Publishing is
deliberately out of scope — pushing to a registry is the consumer's
release flow, not this module's job.

## Install

```console
$ dagger module install github.com/PurpleBooth/dagger/modules/docker@v0.8.0
```

## Check surface

```console
$ dagger check -m docker build
```

## Settings

- `dockerfile` — path relative to the workspace root, the
  conventional name at the root by default, or a subdirectory's
  Dockerfile for a nested build. Empty skips the build check (for
  workspaces that build no image); `image` raises a contract error if
  used without one.
