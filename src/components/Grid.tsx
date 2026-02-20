import { View, Pressable, Text, StyleSheet } from "react-native";
import { useGameStore } from "../store/useGameStore";
import { ITEM_VISUALS } from "../engine/types";

export default function Grid() {
  const { grid, tap, selected } = useGameStore();

  return (
    <View style={styles.grid}>
      {grid.map((item, i) => (
        <Pressable
          key={i}
          style={[
            styles.cell,
            selected === i && styles.selected
          ]}
          onPress={() => tap(i)}
        >
          <Text style={styles.emoji}>
            {item ? ITEM_VISUALS[item.type][item.level - 1] : ""}
          </Text>
          {item && (
            <Text style={styles.level}>{item.level}</Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center" },
  cell: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: "#bdc3c7", // Silver
    justifyContent: "center",
    alignItems: "center",
    margin: 3,
    backgroundColor: "#fff", // White background
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2
  },
  selected: {
    borderColor: "#f1c40f", // Sunflower
    borderWidth: 3,
    backgroundColor: "#fff"
  },
  emoji: {
    fontSize: 30
  },
  level: {
    position: "absolute",
    bottom: 2,
    right: 4,
    fontSize: 10,
    fontWeight: "bold",
    color: "#7f8c8d" // Asbestos
  }
});
