# Updating the upstream version

Upstream is CoinCounter's own image, `ghcr.io/stupleb/coincounter`, which the app repo's Image workflow publishes for both architectures on each `vX.Y.Z` tag.

## Determining the upstream version

The pin is `images.main.source.dockerTag` in `startos/manifest/index.ts`. The latest release is the newest `vX.Y.Z` tag of the app:

```bash
gh api repos/stupleb/coincounter/tags --jq '.[].name' | sort -V | tail -1
```

Its image exists once that tag's Image run has finished:

```bash
docker buildx imagetools inspect ghcr.io/stupleb/coincounter:X.Y.Z
```

## Applying the bump

1. Set `dockerTag` to `ghcr.io/stupleb/coincounter:X.Y.Z@sha256:<digest>`, where the digest is the top-level `Digest` that `imagetools inspect` prints: the index of both architectures.
2. Set `version` in `startos/versions/current.ts` to `X.Y.Z:0`.
