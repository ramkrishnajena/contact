import React from 'react';
import { View, FlatList, StyleSheet, Text, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useContacts } from '../context/ContactContext';
import { ContactCard } from '../components/ContactCard';
import { Colors } from '../constants/Colors';
import { Users } from 'lucide-react-native';
import { SearchBar } from '../components/SearchBar';
import { useState, useMemo } from 'react';

const AllContactsScreen = () => {
    const { contacts, updateContactImage, toggleFavourite, loading } = useContacts();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredContacts = useMemo(() => {
        if (!searchQuery.trim()) return contacts;

        const query = searchQuery.toLowerCase();
        return contacts.filter(contact =>
            contact.name.toLowerCase().includes(query) ||
            contact.phoneNumber.toLowerCase().includes(query)
        );
    }, [contacts, searchQuery]);

    if (loading) {
        return (
            <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
                <StatusBar barStyle="dark-content" />
                <View style={styles.loadingContainer}>
                    <Text style={styles.loadingText}>Loading contacts...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>All Contacts</Text>
                    <Text style={styles.subtitle}>{contacts.length} people</Text>
                </View>
                <View style={styles.headerIcon}>
                    <Users size={24} color={Colors.light.tint} />
                </View>
            </View>
            <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search contacts..."
            />
            <FlatList
                data={filteredContacts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ContactCard
                        contact={item}
                        onUpdateImage={updateContactImage}
                        onToggleFavourite={toggleFavourite}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.light.background,
    },
    header: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.light.text,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 14,
        color: Colors.light.secondary,
        marginTop: 2,
    },
    listContent: {
        paddingBottom: 20,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontSize: 16,
        color: Colors.light.secondary,
    },
});

export default AllContactsScreen;
