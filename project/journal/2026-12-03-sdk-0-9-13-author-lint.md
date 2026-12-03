# SDK 0.9.13 and the author lint base

Meta DEV-TOOLS DT3b (D5, D6). `wildshard upgrade 0.9.13` moved the sdk and cli pins from 0.9.3 (format 0.82.8 to
0.82.12); no codemods ran between the two. It rewrote GUIDE.md and the sdk skills, added `CLAUDE.md` (`@AGENTS.md`),
and recorded the new built world's `look` in `src/hero.json`; the hero stays current, so it was not captured again.

`.oxlintrc.author.json` is now the extend of `@wildshard/sdk/lint/author.json` with this repo's `ignorePatterns` and
an empty `overrides` block. No author rule was off here: the old file's `"off"` and `closedShards` entries all named
engine paths or shards this repo does not have. `pnpm lint` and `wildshard check .` pass with no source change; a
planted engine import is refused by `no-shard-runtime` and `shard-engine-imports`.

The 0.9.13 build re-encodes the world: material colours move into vertex colours (the 24 materials pair up one to one
by roughness and emissive), the GLB blobs are re-encoded, the far tile has 7,840 triangles (was 7,844) and the
shardfile is 7.1 MB (was 19.9 MB). No shard source changed.
