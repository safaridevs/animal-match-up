// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router';

export default function Layout() {
    return (
        <Tabs>
            <Tabs.Screen name="easy" options={{ title: 'Easy 🧸' }} />
            <Tabs.Screen name="medium" options={{ title: 'Medium ⭐' }} />
            <Tabs.Screen name="hard" options={{ title: 'Hard 🔥' }} />
        </Tabs>
    );
}
