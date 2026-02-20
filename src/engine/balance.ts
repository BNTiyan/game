
export const ENERGY_MAX = 20;
export const ENERGY_REGEN_SECONDS = 180;

export function levelValue(level: number) {
  return Math.round(5 * Math.pow(2.2, level - 1));
}

export function coinReward(level: number) {
  return Math.floor(levelValue(level) * 0.2);
}
