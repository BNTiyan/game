
export function baseMutationChance(level: number) {
  switch (level) {
    case 1: return 0.02;
    case 2: return 0.03;
    case 3: return 0.04;
    case 4: return 0.06;
    case 5: return 0.08;
    default: return 0;
  }
}

export function rollMutation(level: number, pity: number) {
  let bonus = 0;
  if (pity >= 20) {
    bonus = (pity - 19) * 0.01;
  }
  return Math.random() < baseMutationChance(level) + bonus;
}
