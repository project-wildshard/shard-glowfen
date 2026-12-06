// @ts-nocheck -- test/tsconfig.json checks this file as plain JS; the run reaches the engine's untyped host internals,
// so `load` keeps the sdk's and the generators' TypeScript sources out of that check.
// WASM-HOST H13: Glowfen's scene state (the sdk's generated module behind the sockets, the shrine and the lanterns' fuel)
// runs on ABI v2's numeric frame and plays as the ABI v0 module it replaces. The scene builds as `wildshard build` builds it
// (the sdk's scene back end with the build's numeric compiler), then the engine's own server walks a player through every
// prompt: a spirit lantern taken and carried, each of the six sockets set, the shrine offered seven times (six fill it).
// After each use and every tenth step of the carry, the record keeps the player's and the shared fields, which panels show
// and whether the prompt took, and the quest facts it filed. V0_RECORDED is that record's sha256 from the ABI v0 build (sdk 0.9.17, whose module is the
// pinned product's db2b75ede801), recorded before the engine stops running ABI v0.
import '@wildshard/sdk/headless/scripts/sim-node-loader.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

/** Import by a computed name, which tsc does not follow. */
const load = specifier => import(specifier);
const { engineRequire } = await load('@wildshard/sdk/headless');
const { loadRapier } = await load('@wildshard/sdk/headless/physics/rapier');
const { createShardfileSim } = await load('@wildshard/sdk/internal/engine/game/plugin/simulation');
const { builtSceneShardfile } = await load('@wildshard/sdk/scene/shardfile');
const { compileNumericScriptV2 } = await load('@wildshard/sdk/numericScriptV2');
const { shard: glowfen } = await load('../src/generators/shard.ts');
const { LANTERN_RUN } = await load('../src/generators/lanterns.ts');

/** sha256 of the walk's record on the ABI v0 build. */
const V0_RECORDED = '48b252c22a746ba740e819618bf346b089ccddc26235f5b1511b32188666a331';
const PLAYER = 'actor.player';

/** The scene's shardfile and assets, with the scene state module `compile` builds (src/generators/shard.ts's options). */
export function built(compile = compileNumericScriptV2) {
  return builtSceneShardfile(glowfen.describe(), compile, { extend: data => ({ ...data, quests: LANTERN_RUN }) });
}

/** The walk's record on the server of a shardfile and its assets. */
export async function walk({ shard, assets }) {
  const rapier = await loadRapier(Uint8Array.from(readFileSync(engineRequire.resolve('@dimforge/rapier3d-simd/rapier_wasm3d_bg.wasm'))));
  const facts = [];
  const sim = createShardfileSim(shard, assets, { rapier, quest: { fact: name => { facts.push(name); }, coins: () => undefined } });
  try {
    const lane = sim.lane, player = sim.host.players.get(PLAYER);
    if (lane === undefined || player === undefined) throw new Error('no state lane or player');
    const steps = n => { for (let i = 0; i < n; i++) sim.host.step(); };
    const shown = () => shard.targets.panels.filter(row => {
      const field = shard.state[row.scope].find(f => f.id === row.fieldId)?.name ?? '';
      return lane.world.view(PLAYER)[row.scope][field] === row.equals;
    }).map(row => row.panel);
    const record = [];
    const note = (what, took) => { const view = lane.world.view(PLAYER); record.push([what, took, view.shared, view.player, shown(), facts.splice(0)]); };
    const use = id => {
      const row = shard.targets.interactions.find(r => r.id === id);
      if (row === undefined) throw new Error(`no prompt ${id}`);
      const stand = [[0, 1.2], [1.2, 0], [-1.2, 0], [0, -1.2]].find(([dx, dz]) => {
        player.position.set(row.at[0] + dx, row.at[1] - 1.68 + 0.3, row.at[2] + dz); player.motor.resetAt(player.position); steps(2);
        return sim.selectedInteraction(PLAYER) === id;
      });
      const took = stand !== undefined && sim.interact(id, PLAYER);
      steps(6); note(id, took);
    };
    steps(10); note('start', true);
    use('glowfen.lantern.1');
    for (let i = 0; i < 12; i++) { steps(10); note('carry', true); }
    for (let i = 1; i <= 6; i++) use(`glowfen.socket.${String(i)}`);
    for (let i = 0; i < 7; i++) use('glowfen.shrine.offer');
    return record;
  } finally { sim.dispose(); }
}

test('the scene state module is ABI v2', async () => {
  const { shard, assets } = await built();
  const [module] = shard.sim.scripts;
  const exported = WebAssembly.Module.exports(new WebAssembly.Module(Uint8Array.from(assets.get(module) ?? []))).map(row => row.name);
  assert.ok(exported.includes('ws_step') && !exported.includes('on_tick'));
});

// The v2-carry guard: no module the scene ships runs on ABI v0 or v1, and no script row or program names one. Glowfen has
// no return projection; one added later must carry its v2 candidate (the census in engine test/script-abi-census.test.ts).
test('every module and script row the scene ships is ABI v2', async () => {
  const { shard, assets } = await built(), old = [];
  for (const [hash, bytes] of assets) {
    const data = Uint8Array.from(bytes);
    if (data[0] !== 0 || data[1] !== 0x61 || data[2] !== 0x73 || data[3] !== 0x6d) continue;
    const exported = WebAssembly.Module.exports(new WebAssembly.Module(data)).map(row => row.name);
    if (exported.includes('on_tick') || exported.includes('ws_handle')) old.push(`module ${hash.slice(0, 12)}`);
  }
  const visit = (value, path) => {
    if (Array.isArray(value)) { value.forEach((item, index) => visit(item, `${path}[${index}]`)); return; }
    if (typeof value !== 'object' || value === null) return;
    const script = value.script;
    if (typeof script === 'object' && script !== null && typeof script.module === 'string' && value.v2 === undefined && script.abi !== '2.0') old.push(`program ${path}`);
    if (typeof value.module === 'string' && (value.abi === '1.0' || value.abi === 1)) old.push(`row ${path}`);
    for (const [key, child] of Object.entries(value)) visit(child, `${path}.${key}`);
  };
  visit(shard, 'shard');
  assert.deepEqual(old, []);
});

test('the walk plays on ABI v2 as it played on the ABI v0 module', async () => {
  const record = await walk(await built());
  const last = record.at(-1);
  assert.equal(last?.[2]['glowfen.shrine.lights'], 6, 'six lights offered');
  assert.ok(last?.[4].includes('glowfen.shrine.flame'), 'the flame burns');
  assert.deepEqual(record.filter(row => row[0] === 'glowfen.shrine.offer').map(row => row[2]['glowfen.shrine.lights']), [1, 2, 3, 4, 5, 6, 6], 'a seventh offer adds nothing');
  assert.equal(createHash('sha256').update(JSON.stringify(record)).digest('hex'), V0_RECORDED);
}, { timeout: 600_000 });
