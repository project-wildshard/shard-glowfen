# Z1: the sdk declares the glow field (lane zones-small)

HOST-AUDIT Z1 (meta host-audit plan, "Fast finish"): Glowfen uploads once on sdk 0.10.10 with `weather` on.

- sdk 0.10.10 (sharddev `plan/w3-sdk` 3e857554) declares the host field a `world.weather` climate channel writes, at
  the id and range `world.field` gave it. `shard.ts` declared the same field by hand under the `weather` switch; on the
  linked 0.10.10 the switch-on build is byte-identical with and without it, so the hand declaration goes. Off, nothing
  changes (it was only added with the switch on).
- Proof on the linked sdk 0.10.10 (format 0.111.0, engine 765c22ae9, the v0.1.143 cut), against the live 0.0.14 build
  on sdk 0.10.8: the proof tape plus 1200 walk ticks in the headless worker `wildshard prove` runs, every tick's
  committed world and effects equal (4784 ticks, `glowfen.lit` at 3519); saves at 600, 1800, 3000 and 4000 restore into
  the new build and commit the same worlds to the end. The lit look (emitters on the climate channel) is not checked in
  a browser here; w3-generic proved the channel equals the old eased field every tick.
- The flip (ON gets `weather`, version 0.0.15, hero) waits for sdk 0.10.10 on npm: meta
  `support/host-audit/Z1-UPLOADS.md`.
