import { View, StyleSheet } from "react-native";
import MyButton from "../components/ButtonComponent";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Bungkus tombol di dalam View ini */}
      <View style={styles.row}>
        <View style={styles.buttonWrapper}>
          <MyButton
            title="Batal"
            color="#8e8e93"
            onPress={() => {
              console.log("Batal diclick");
            }}
          />
        </View>

        <View style={styles.buttonWrapper}>
          <MyButton
            title="Oke"
            color="#007AFF"
            onPress={() => {
              console.log("Oke diclick");
            }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
});
