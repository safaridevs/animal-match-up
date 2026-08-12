// app/(tabs)/index.tsx
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🐾 Welcome to Animal Match-Up!</Text>
      <Text style={styles.subtitle}>Pick your challenge:</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/easy")}
      >
        <Text style={styles.buttonText}>🧸 Easy</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/medium")}
      >
        <Text style={styles.buttonText}>⭐ Medium</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/hard")}
      >
        <Text style={styles.buttonText}>🔥 Hard</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9E5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF8C00",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 20,
    marginBottom: 20,
    color: "#555",
  },
  button: {
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginVertical: 10,
    width: 200,
    alignItems: "center",
    elevation: 3,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "600",
  },
});
