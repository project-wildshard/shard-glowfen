# Wave 2 small shards: Glowfen (lane w2-ship-small)

- sdk 0.10.8 (format 0.110.0, engine 0.1.138): `wildshard upgrade 0.10.8`, check pass, no codemods. Version 0.0.14, hero
  recaptured (`src/shard.json` is in the hero's content hash).
- `sword` and `glyph` need no rename: format 0.110 keeps them as stock icons.
- HA9 (the `glowfen.glow` lantern light) is not ported here: the climate repair writes the row, and the port needs the page's
  `weather.fields` feature dropped and a beat proof (light the lanterns one at a time, read the channel per tick) plus the
  emitters' frame; held for a lane with the budget for both.
