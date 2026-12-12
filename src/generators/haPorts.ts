// HOST-AUDIT Z step (lane small-looks): each port off an engine host onto its generic row is built and proven behind a
// switch, so main keeps building the shipped bytes until the port is proven. A switch is on when `WS_HA_PORTS` (comma
// separated) names it, or when it is in ON below. Off, the build is byte for byte the shipped one.
export type HaPort = 'weather';

const ON: ReadonlySet<HaPort> = new Set<HaPort>(['weather']);

/** Whether a HOST-AUDIT port is switched on for this build. */
export function haPort(port: HaPort): boolean {
  if (ON.has(port)) return true;
  const { WS_HA_PORTS: named = '' } = process.env;
  return named.split(',').map((name): string => name.trim()).includes(port);
}
