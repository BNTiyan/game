import { rollMutation } from "./mutation";
import { coinReward } from "./balance";
import { Item, ItemType, MAX_LEVEL } from "./types";

export function tryMerge(a: Item, b: Item, pity: number) {
  if (!a || !b) return null;
  if (a.type !== b.type) return null; // Only merge same types for now
  if (a.level !== b.level) return null;
  if (a.level >= MAX_LEVEL) return null;

  const isMutation = rollMutation(a.level, pity);

  return {
    level: a.level + 1,
    type: a.type,
    coins: coinReward(a.level + 1),
    resetPity: isMutation
  };
}
