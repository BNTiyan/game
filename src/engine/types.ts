export enum ItemType {
    HUMAN = 'human',
    ROBOT = 'robot',
    CAR = 'car',
    ALIEN = 'alien',
    MYSTERY = 'mystery'
}

export interface Item {
    id: string;
    type: ItemType;
    level: number;
}

export const MAX_LEVEL = 6;

// Emoji mappings for visualization
export const ITEM_VISUALS: Record<ItemType, string[]> = {
    [ItemType.HUMAN]: ['👶', '👦', '👨', '👮', '🧙‍♂️', '👑'],
    [ItemType.ROBOT]: ['🔩', '🔧', '🤖', '🦾', '🕹️', '📡'],
    [ItemType.CAR]: ['🛞', '🛴', '🚲', '🏍️', '🚗', '🏎️'],
    [ItemType.ALIEN]: ['🦠', '🐛', '👽', '🛸', '🪐', '🌌'],
    [ItemType.MYSTERY]: ['📦', '📦', '📦', '📦', '📦', '📦']
};
