// components/MemoryGame.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const animals = ['🐶', '🐱', '🐰', '🦊', '🐻', '🐼', '🐨', '🦁'];

interface Props {
    difficulty: 'easy' | 'medium' | 'hard';
    onStart: () => void;
    onScore: (points: number) => void;
}

interface Card {
    id: number;
    symbol: string;
    flipped: boolean;
    matched: boolean;
}

export default function MemoryGame({ difficulty, onStart, onScore }: Props) {
    const pairCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
    const [cards, setCards] = useState<Card[]>([]);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matchedCount, setMatchedCount] = useState(0);

    useEffect(() => {
        const selected = animals.slice(0, pairCount);
        const duplicated = [...selected, ...selected];
        const shuffled = duplicated
            .map((symbol, i) => ({ id: i, symbol, flipped: false, matched: false }))
            .sort(() => Math.random() - 0.5);
        setCards(shuffled);
        onStart();
    }, [difficulty]);

    const handlePress = (index: number) => {
        if (flipped.length === 2 || cards[index].flipped || cards[index].matched) return;

        const newCards = [...cards];
        newCards[index].flipped = true;
        setCards(newCards);
        setFlipped((prev) => [...prev, index]);
    };

    useEffect(() => {
        if (flipped.length === 2) {
            const [first, second] = flipped;
            const newCards = [...cards];

            // Delay before checking match to allow flip to render
            const timer = setTimeout(() => {
                const isMatch = newCards[first].symbol === newCards[second].symbol;

                if (isMatch) {
                    newCards[first].matched = true;
                    newCards[second].matched = true;
                    setMatchedCount((count) => count + 1);
                    onScore(1);
                } else {
                    newCards[first].flipped = false;
                    newCards[second].flipped = false;
                }

                setCards(newCards);
                setFlipped([]);
            }, 500); // allow half a second for user to see cards

            return () => clearTimeout(timer);
        }
    }, [flipped]);


    return (
        <View style={styles.grid}>
            {cards.map((card, index) => (
                <TouchableOpacity
                    key={card.id}
                    onPress={() => handlePress(index)}
                    style={[styles.card, card.flipped || card.matched ? styles.cardFlipped : null]}
                >
                    <Text style={styles.emoji}>{card.flipped || card.matched ? card.symbol : '❓'}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 12,
        paddingHorizontal: 10,
        paddingBottom: 20,
    },

    card: {
        width: '22%', // Adjusted to be responsive across devices
        aspectRatio: 1, // Ensures square tiles
        backgroundColor: '#FBBF24',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        margin: 4,
    },

    cardFlipped: {
        backgroundColor: '#34D399',
    },
    emoji: {
        fontSize: 28,
    },
});
