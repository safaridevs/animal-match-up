// screens/MediumScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MemoryGame from '@components/MemoryGame';



export default function MediumScreen() {
    const [score, setScore] = useState(0);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        let timer: any;
        if (startTime !== null) {
            timer = setInterval(() => {
                setElapsed(Math.floor((Date.now() - startTime) / 1000));
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [startTime]);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>🐾 Medium Mode</Text>
            <Text style={styles.info}>Score: {score} | Time: {elapsed}s</Text>
            <MemoryGame
                difficulty="medium"
                onStart={() => setStartTime(Date.now())}
                onScore={(points) => setScore(score + points)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', paddingTop: 60, backgroundColor: '#FFF9DB' },
    header: { fontSize: 28, fontWeight: 'bold', color: '#F97316', marginBottom: 10 },
    info: { fontSize: 16, color: '#374151', marginBottom: 10 },
});

