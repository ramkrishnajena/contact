import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { ContactCard } from '../components/ContactCard';
import { Colors, Spacing } from '../theme/colors';
import { Contact } from '../types/contact';
import { Heart } from 'lucide-react-native';

interface FavouritesScreenProps {
    favourites: Contact[];
    toggleFavourite: (id: string) => void;
}

export const FavouritesScreen: React.FC<FavouritesScreenProps> = ({
    favourites,
    toggleFavourite,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Favourites</Text>
            </View>

            <FlatList
                data={favourites}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <ContactCard contact={item} onToggleFavourite={toggleFavourite} />
                )}
                contentContainerStyle={styles.listContent}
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
        paddingTop: 60,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.text,
    },
    listContent: {
        paddingBottom: Spacing.xl,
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
