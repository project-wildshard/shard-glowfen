# Wave 2 small shards: Glowfen (lane w2-ship-small)

- sdk 0.10.8 (format 0.110.0, engine 0.1.138): `wildshard upgrade 0.10.8`, check pass, no codemods. Version 0.0.14, hero
  recaptured (`src/shard.json` is in the hero's content hash).
- `sword` and `glyph` need no rename: format 0.110 keeps them as stock icons.
- HA9 (the `glowfen.glow` lantern light) is not ported here: the climate repair writes the row, and the port needs the page's
  `weather.fields` feature dropped and a beat proof (light the lanterns one at a time, read the channel per tick) plus the
  emitters' frame; held for a lane with the budget for both.

## small-looks (HOST-AUDIT build, 2026-12-10): HA9 weather switch, held

- `generators/haPorts.ts` (new, the switch pattern) and switch `weather`, OFF (the off build is byte-equal to `out/glowfen`):
  `glowField` writes one calm plain `world.weather` row whose climate is the `ha9-weather-climate` repair's (channel
  `glowfen-glow` writing `glowfen.glow`, linear ease 0.15, rest 0.2, seven holds over `glowfen.lit`'s flags) instead of
  `world.field`; `shard.ts` declares the host field at 6501, the id `world.field` gave it.
- Held: sdk 0.10.8 refuses the build with it on: `emitter glowfen.shrine follows field glowfen.glow, which no
  world.field declares` (`scene/lower.ts`). The sdk piece: an emitter may follow a field a `world.weather` climate
  channel writes. And Dunes' browser beat found the native climate's quest holds do not move with a lone player's raised
  flags on a dev page (engine). Both in meta Z-OTHERS. The hero is now stale for `src/`: recapture before the next upload.
