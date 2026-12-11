import { defineShard } from '@wildshard/sdk/scene/shard';
import identity from '../identity.json' with { type: 'json' };
import { LANTERN_RUN } from './lanterns';
import { GLOW, GLOW_REST, buildGlowfen } from './world';
import { haPort } from './haPorts';
import { SCENE_FIELD_BASE } from '@wildshard/sdk/scene/shardfile';

/** This shard: the scene `world.ts` builds and the lantern run (`lanterns.ts`), under this project's identity. */
/** HOST-AUDIT HA9 (switch `weather`): with no `world.field` the glow's host field is declared here, at the id and range the
 *  field had (the first scene field id), so the state book stays the same. */
const GLOW_FIELD = { id: SCENE_FIELD_BASE, name: GLOW, type: 'f64', privacy: 'host', default: GLOW_REST, min: 0, max: 1 } as const;
export const shard = defineShard(identity, buildGlowfen, { extend: (data) => ({ ...data, quests: LANTERN_RUN,
  ...haPort('weather') ? { state: { ...data.state, shared: [GLOW_FIELD, ...data.state.shared] } } : {} }) });
