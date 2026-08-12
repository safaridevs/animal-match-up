// app/(tabs)/easy.tsx
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

const EMOJIS = ["🐶", "🐱", "🦁", "🐷", "🐸", "🐼", "🐵", "🐰"];
const getShuffledCards = () => {
  const cards = [...EMOJIS, ...EMOJIS];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
};

export default function EasyScreen() {
  const [cards, setCards] = useState(getShuffledCards());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleFlip = (index: number) => {
    if (
      flipped.length === 2 ||
      flipped.includes(index) ||
      matched.includes(index)
    )
      return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first] === cards[second]) {
        setMatched([...matched, first, second]);
      }
      setTimeout(() => setFlipped([]), 1000);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>🎯 Match the Animals!</Text>
      <View style={styles.board}>
        {cards.map((emoji, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(index);
          return (
            <TouchableOpacity
              key={index}
              style={[styles.card, isFlipped && styles.cardFlipped]}
              onPress={() => handleFlip(index)}
            >
              <Text style={styles.cardText}>{isFlipped ? emoji : "❓"}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    alignItems: "center",
    backgroundColor: "#FFF9E5",
    minHeight: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#FF8C00",
  },
  board: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 340,
  },
  card: {
    width: 75,
    height: 75,
    margin: 5,
    borderRadius: 10,
    backgroundColor: "#FFD700",
    justifyContent: "center",
    alignItems: "center",
  },
  cardFlipped: {
    backgroundColor: "#FFFFFF",
  },
  cardText: {
    fontSize: 32,
  },
});
