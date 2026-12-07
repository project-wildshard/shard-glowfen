# 2026-12-06 Glowfen's scene state on ABI v2 (WASM-HOST H13)

Lane opus-wasm-shards. The engine census lists one Glowfen line: ABI 0
module db2b75ede801 in sim/sim. That is no script of ours: it is the
sdk's generated scene state module (the shrine and lantern `sets`
prompts). sharddev e8ff8070 writes it on ABI v2's numeric frame, so the
port is an sdk bump plus the proof that it plays the same.

- sdk 0.9.17 first (`wildshard upgrade`); the build still writes the v0
  module, byte for byte the pinned db2b75ede801.
- sdk 0.9.18 (tag 4ba39bc9, carrying sharddev e8ff8070): the build
  writes the scene state as v2 module 443541494826, a `sim/modules`
  row `scene.state`. The parked run test came back as
  `test/scene-state-v2.test.mjs`, plus a v2-carry guard: no shipped
  module exports `on_tick` or `ws_handle`, and no program or row is
  ABI 1. Glowfen has no return projection, so there is no layout to
  guard.
- The census over `out/glowfen` finds nothing. On a local engine
  candidate pin (never committed), the census drops the Glowfen line,
  and built-shards, cook-built-shards, placed-cards and
  navigation-arrival pass (42 tests).
- The hero was recaptured on the v2 build (`wildshard dev` plus
  `wildshard hero`), and the new thumb shows the moonlit fen.

- sdk 0.9.19 (tag fd011816; format 0.87.1, engine 0.1.124, no return
  witness): `wildshard upgrade` passes check, and the shard tests pass.
  The census over `out/` finds nothing. Local candidate pins of
  Brasscap, Glowfen and Nine (never committed) were installed in an
  engine worktree at plan/wasm-delete 339d20be9, which deletes the v0
  and v1 hosts. There, every test that names these shards passes
  (19 of 19), across brain-state-published, declared-kit-tape,
  lone-restore-no-walls, open-world, pinned-restore-play,
  released-save-play, script-parity and template-strikes-hurt. On
  engine main the census lists none of their lines.
