import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ContactCard } from '../components/ContactCard';
import { Colors, Spacing } from '../theme/colors';
import { Contact } from '../types/contact';
import { Heart } from 'lucide-react-native';

interface FavouritesScreenProps {
    favourites: Contact[];
    toggleFavourite: (id: string) => void;
    onUpdatePhoto: (id: string, uri: string) => void;
}

export const FavouritesScreen: React.FC<FavouritesScreenProps> = ({
    favourites,
    toggleFavourite,
    onUpdatePhoto,
}) => {
    const insets = useSafeAreaInsets();
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.surface, Colors.background]}
                style={[styles.header, { paddingTop: insets.top + Spacing.md }]}
            >
                <Text style={styles.title}>Favourites</Text>
            </LinearGradient>

            <FlatList
                data={favourites}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <ContactCard
                        contact={item}
                        onToggleFavourite={toggleFavourite}
                        onUpdatePhoto={onUpdatePhoto}
                    />
                )}
                contentContainerStyle={[
                    styles.listContent,
                    { paddingBottom: insets.bottom + 100 }
                ]}
                ListEmptyComponent={() => (
                    <View style={styles.centered}>
                        <Heart size={64} color={Colors.border} style={{ marginBottom: 16 }} />
                        <Text style={styles.emptyText}>No favourite contacts yet</Text>
                        <Text style={styles.subtitle}>Tap the star icon to add favourites</Text>
                    </View>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        padding: Spacing.md,
        backgroundColor: Colors.surface,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
    },
    listContent: {
        paddingTop: Spacing.sm,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 150,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
});
