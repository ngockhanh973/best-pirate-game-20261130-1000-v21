// Wind: direction names and the compass angle each one means.
// NW 14 kt on the sail shot, W 18 kt on the battle shot.
export const WIND_DIRECTIONS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

export function windLabel(dir, kt) {
  return `WIND ${dir} ${kt} kt`;
}

export function windAngleDeg(dir) {
  return { N: -90, NE: -45, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: -135 }[dir] ?? -135;
}
