import React, { useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Grid from "./src/components/Grid";
import { useGameStore } from "./src/store/useGameStore";
import { ItemType } from "./src/engine/types";

export default function App() {
  const { coins, energy, evolutionPoints, dailyReward, regenEnergy, buyItem } = useGameStore();

  useEffect(() => {
    const interval = setInterval(() => {
      regenEnergy();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chapter 1: First Contact</Text>
      </View>

      {/* Resources */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>COINS</Text>
          <Text style={styles.statValue}>🪙 {coins}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>ENERGY</Text>
          <Text style={styles.statValue}>⚡ {energy}/20</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>EP</Text>
          <Text style={styles.statValue}>🧬 {evolutionPoints}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Grid Area */}
        <View style={styles.gridContainer}>
          <Grid />
        </View>

        {/* Market */}
        <View style={styles.marketContainer}>
          <Text style={styles.marketTitle}>🏪 MARKET (1 ⚡)</Text>
          <View style={styles.marketRow}>
            {[ItemType.HUMAN, ItemType.ROBOT, ItemType.CAR].map((type) => {
              const stock = useGameStore(state => state.market[type]?.stock ?? 0);
              const maxStock = 20;
              return (
                <TouchableOpacity
                  key={type}
                  style={[styles.marketBtn, (stock === 0 || energy < 1) && styles.disabledBtn]}
                  onPress={() => buyItem(type)}
                  disabled={stock === 0 || energy < 1}
                >
                  <Text style={styles.marketEmoji}>
                    {type === ItemType.HUMAN ? '👶' : type === ItemType.ROBOT ? '🔩' : '🛞'}
                  </Text>
                  <Text style={styles.marketText}>{type.charAt(0).toUpperCase() + type.slice(1)}</Text>
                  <Text style={styles.stockText}>{stock}/{maxStock}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={styles.marketRow}>
            {[ItemType.ALIEN].map((type) => {
              const stock = useGameStore(state => state.market[type]?.stock ?? 0);
              const maxStock = 20;
              return (
                <TouchableOpacity
                  key={type}
                  style={[styles.marketBtn, (stock === 0 || energy < 1) && styles.disabledBtn]}
                  onPress={() => buyItem(type)}
                  disabled={stock === 0 || energy < 1}
                >
                  <Text style={styles.marketEmoji}>🦠</Text>
                  <Text style={styles.marketText}>Alien</Text>
                  <Text style={styles.stockText}>{stock}/{maxStock}</Text>
                </TouchableOpacity>
              );
            })}
            <TouchableOpacity style={[styles.marketBtn, { opacity: 0.5 }]} disabled>
              <Text style={styles.marketEmoji}>❓</Text>
              <Text style={styles.marketText}>???</Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.dailyBtn} onPress={dailyReward}>
          <Text style={styles.dailyText}>🎁 Claim Daily Reward</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#34495e" }, // Wet Asphalt / Midnight Blue mix

  header: {
    padding: 20,
    backgroundColor: "#2c3e50",
    borderBottomWidth: 4,
    borderBottomColor: "#f1c40f", // Sun Flower Yellow accent
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    zIndex: 10
  },
  headerTitle: {
    color: "#ecf0f1",
    fontSize: 22,
    fontWeight: "900",
    letterSpacing: 1,
    textTransform: "uppercase"
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "90%",
    alignSelf: "center",
    marginTop: 20,
    paddingVertical: 15,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)"
  },
  statBox: { alignItems: "center" },
  statLabel: { color: "#bdc3c7", fontSize: 11, fontWeight: "800", marginBottom: 4 },
  statValue: { color: "#fff", fontSize: 18, fontWeight: "bold" },

  scrollContent: { alignItems: "center", paddingBottom: 60 },

  gridContainer: {
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
    backgroundColor: "#ecf0f1", // Clouds (Light gray) for contrast
    borderRadius: 20,
    borderWidth: 4,
    borderColor: "#bdc3c7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10
  },

  marketContainer: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5
  },
  marketTitle: {
    color: "#2c3e50",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 15,
    textAlign: "center"
  },
  marketRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15
  },
  marketBtn: {
    width: 80,
    height: 90,
    backgroundColor: "#95a5a6", // Default Gray
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    borderBottomWidth: 4,
    borderBottomColor: "rgba(0,0,0,0.2)",
  },
  disabledBtn: {
    opacity: 0.4,
    backgroundColor: "#bdc3c7",
    borderColor: "transparent"
  },
  marketEmoji: { fontSize: 32 },
  marketText: { color: "#fff", fontSize: 11, fontWeight: "bold", marginTop: 4, textShadowRadius: 2, textShadowColor: "rgba(0,0,0,0.2)" },
  stockText: { color: "rgba(255,255,255,0.9)", fontSize: 10, marginTop: 2, fontWeight: "600" },

  dailyBtn: {
    marginTop: 30,
    backgroundColor: "#2ecc71", // Emerald
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    borderBottomWidth: 4,
    borderBottomColor: "#27ae60",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4
  },
  dailyText: { color: "#fff", fontWeight: "900", fontSize: 16, textTransform: "uppercase" }
});
