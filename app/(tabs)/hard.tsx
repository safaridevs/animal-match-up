
// screens/HardScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MemoryGame from '@components/MemoryGame';


export default function HardScreen() {
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [gameOver, setGameOver] = useState(false);

    useEffect(() => {
        if (timeLeft > 0 && !gameOver) {
            const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0 && !gameOver) {
            setGameOver(true);
        }
    }, [timeLeft, gameOver]);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>🔥 Hard Mode</Text>
            <Text style={styles.info}>Score: {score} | Time Left: {timeLeft}s</Text>
            {!gameOver ? (
                <MemoryGame
                    difficulty="hard"
                    onStart={() => {}}
                    onScore={(points) => setScore(score + points)}
                />
            ) : (
                <Text style={styles.gameOver}>⏰ Time's Up!</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', paddingTop: 60, backgroundColor: '#FEE2E2' },
    header: { fontSize: 28, fontWeight: 'bold', color: '#DC2626', marginBottom: 10 },
    info: { fontSize: 16, color: '#374151', marginBottom: 10 },
    gameOver: { fontSize: 24, color: '#9B2226', fontWeight: 'bold', marginTop: 20 },
});
