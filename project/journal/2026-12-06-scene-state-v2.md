# 2026-12-06 Glowfen's scene state on ABI v2 (WASM-HOST H13)

Lane opus-wasm-shards. The engine census lists one Glowfen line: ABI 0
module db2b75ede801 in sim/sim. That is no script of ours: it is the
sdk's generated scene state module (the shrine and lantern `sets`
prompts). sharddev e8ff8070 writes it on ABI v2's numeric frame, so the
port is an sdk bump plus the proof that it plays the same.

- sdk 0.9.17 first (`wildshard upgrade`); the build still writes the v0
  module, byte for byte the pinned db2b75ede801.
