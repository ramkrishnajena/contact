import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator, TextInput, RefreshControl } from 'react-native';
import { Search } from 'lucide-react-native';
import { ContactCard } from '../components/ContactCard';
import { Colors, Spacing } from '../theme/colors';
import { Contact } from '../types/contact';

interface AllContactsScreenProps {
    contacts: Contact[];
    loading: boolean;
    toggleFavourite: (id: string) => void;
    refreshContacts: () => void;
}

export const AllContactsScreen: React.FC<AllContactsScreenProps> = ({
    contacts,
    loading,
    toggleFavourite,
    refreshContacts,
}) => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredContacts = contacts.filter(contact =>
        (contact.name || '').toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading && contacts.length === 0) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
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
            </View>

            <FlatList
                data={filteredContacts}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <ContactCard contact={item} onToggleFavourite={toggleFavourite} />
                )}
                contentContainerStyle={styles.listContent}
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
        paddingTop: 60, // Basic safe area handling for header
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
        paddingBottom: Spacing.xl,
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
