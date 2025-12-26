import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, TextInput, RefreshControl } from 'react-native';
import { Search } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ContactCard } from '../components/ContactCard';
import { Colors, Spacing } from '../theme/colors';
import { Contact } from '../types/contact';

interface AllContactsScreenProps {
    contacts: Contact[];
    loading: boolean;
    toggleFavourite: (id: string) => void;
    onUpdatePhoto: (id: string, uri: string) => void;
    refreshContacts: () => void;
}

export const AllContactsScreen: React.FC<AllContactsScreenProps> = ({
    contacts,
    loading,
    toggleFavourite,
    onUpdatePhoto,
    refreshContacts,
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const insets = useSafeAreaInsets();

    const filteredContacts = contacts.filter(contact =>
        (contact.name || '').toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading && contacts.length === 0) {
        return (
            <View style={[styles.centered, { paddingTop: insets.top + 100 }]}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[Colors.surface, Colors.background]}
                style={[styles.header, { paddingTop: insets.top + Spacing.md }]}
            >
                <Text style={styles.title}>All Contacts</Text>
                <View style={styles.searchContainer}>
                    <Search size={20} color={Colors.textSecondary} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search contacts..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor={Colors.textSecondary}
                    />
                </View>
            </LinearGradient>

            <FlatList
                data={filteredContacts}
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
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={refreshContacts} tintColor={Colors.primary} />
                }
                ListEmptyComponent={() => (
                    <View style={styles.centered}>
                        <Text style={styles.emptyText}>
                            {searchQuery ? 'No contacts found' : 'No contacts available'}
                        </Text>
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
        marginBottom: Spacing.md,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background,
        borderRadius: 12,
        paddingHorizontal: Spacing.md,
        height: 48,
    },
    searchIcon: {
        marginRight: Spacing.sm,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.text,
    },
    listContent: {
        paddingTop: Spacing.sm,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: Colors.textSecondary,
    },
});
