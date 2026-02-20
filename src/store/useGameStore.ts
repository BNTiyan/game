import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { tryMerge } from "../engine/merge";
import { ENERGY_MAX, ENERGY_REGEN_SECONDS } from "../engine/balance";
import { Item, ItemType, MAX_LEVEL } from "../engine/types";

const GRID_SIZE = 42;

const MARKET_REFRESH_MS = 120000; // 2 minutes
const MAX_STOCK = 20;

interface MarketState {
  stock: number;
  lastRestock: number;
}

interface GameState {
  coins: number;
  energy: number;
  evolutionPoints: number;
  lastRegen: number;
  lastDaily: number;
  market: Record<ItemType, MarketState>;
  grid: (Item | null)[];
  selected: number | null;
  pity: number;
  tap: (i: number) => void;
  regenEnergy: () => void;
  dailyReward: () => void;
  buyItem: (type: ItemType) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      coins: 250,
      energy: ENERGY_MAX,
      evolutionPoints: 0,
      lastRegen: Date.now(),
      lastDaily: 0,
      market: {
        [ItemType.HUMAN]: { stock: MAX_STOCK, lastRestock: Date.now() },
        [ItemType.ROBOT]: { stock: MAX_STOCK, lastRestock: Date.now() },
        [ItemType.CAR]: { stock: MAX_STOCK, lastRestock: Date.now() },
        [ItemType.ALIEN]: { stock: MAX_STOCK, lastRestock: Date.now() },
        [ItemType.MYSTERY]: { stock: MAX_STOCK, lastRestock: Date.now() },
      },
      grid: Array.from({ length: GRID_SIZE }, (_, i) =>
        i < 3 ? { id: Math.random().toString(), type: ItemType.HUMAN, level: 1 } : null
      ),
      selected: null,
      pity: 0,

      regenEnergy: () => {
        const now = Date.now();
        const state = get();

        // Energy Regen
        const diff = Math.floor((now - state.lastRegen) / 1000);
        const regen = Math.floor(diff / ENERGY_REGEN_SECONDS);

        let newEnergy = state.energy;
        let newLastRegen = state.lastRegen;

        if (regen > 0) {
          newEnergy = Math.min(ENERGY_MAX, state.energy + regen);
          newLastRegen = now;
        }

        // Market Restock
        const newMarket = { ...state.market };
        let marketUpdated = false;

        (Object.keys(newMarket) as ItemType[]).forEach(type => {
          const itemMarket = newMarket[type];
          if (itemMarket.stock < MAX_STOCK) {
            const timeDiff = now - itemMarket.lastRestock;
            const itemsToAdd = Math.floor(timeDiff / MARKET_REFRESH_MS);

            if (itemsToAdd > 0) {
              newMarket[type] = {
                stock: Math.min(MAX_STOCK, itemMarket.stock + itemsToAdd),
                lastRestock: now
              };
              marketUpdated = true;
            }
          } else {
            // Ensure lastRestock stays current if full, to prevent massive jump after spending
            if (now - itemMarket.lastRestock > MARKET_REFRESH_MS) {
              newMarket[type] = { ...itemMarket, lastRestock: now };
              marketUpdated = false; // logic adjust: actually we just update timestamp
            }
          }
        });

        if (regen > 0 || marketUpdated) {
          set({
            energy: newEnergy,
            lastRegen: newLastRegen,
            market: newMarket
          });
        }
      },

      buyItem: (type: ItemType) => {
        const state = get();
        const cost = 10; // Coin cost
        const energyCost = 1;

        if (state.coins < cost) return;
        if (state.energy < energyCost) return;

        const marketItem = state.market[type];
        if (marketItem.stock <= 0) return;

        const emptyIndex = state.grid.findIndex(item => item === null);
        if (emptyIndex === -1) return;

        const newItem: Item = {
          id: Math.random().toString(),
          type,
          level: 1
        };

        const newGrid = [...state.grid];
        newGrid[emptyIndex] = newItem;

        set({
          coins: state.coins - cost,
          energy: state.energy - energyCost,
          grid: newGrid,
          market: {
            ...state.market,
            [type]: {
              ...marketItem,
              stock: marketItem.stock - 1,
              // If we were at max stock, start the timer now
              lastRestock: marketItem.stock === MAX_STOCK ? Date.now() : marketItem.lastRestock
            }
          }
        });
      },

      dailyReward: () => {
        const now = Date.now();
        if (now - get().lastDaily > 86400000) {
          set(state => ({
            coins: state.coins + 100,
            energy: ENERGY_MAX,
            evolutionPoints: state.evolutionPoints + 1,
            lastDaily: now
          }));
        }
      },

      tap: (i) => {
        const state = get();
        const item = state.grid[i];

        if (state.selected === null) {
          if (item) set({ selected: i });
          return;
        }

        if (state.selected === i) {
          set({ selected: null });
          return;
        }

        const sourceItem = state.grid[state.selected];

        // Move logic
        if (!item) {
          const newGrid = [...state.grid];
          newGrid[i] = sourceItem;
          newGrid[state.selected] = null;
          set({ grid: newGrid, selected: null });
          return;
        }

        // Merge logic - MOVED CHECK: No longer costs energy

        const result = tryMerge(sourceItem!, item, state.pity);

        if (!result) {
          set({ selected: i });
          return;
        }

        const newGrid = [...state.grid];
        newGrid[state.selected] = null;
        newGrid[i] = {
          id: Math.random().toString(),
          type: result.type,
          level: result.level
        };

        set({
          grid: newGrid,
          coins: state.coins + result.coins, // Award coins
          // energy: state.energy - 1, // REMOVED ENERGY COST
          selected: null,
          pity: result.resetPity ? 0 : state.pity + 1
        });
      }
    }),
    {
      name: "game-storage-v3", // Bump version for market state
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
