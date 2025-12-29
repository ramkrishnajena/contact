import React from 'react';
import { View, FlatList, StyleSheet, Text, StatusBar, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useContacts } from '../context/ContactContext';
import { ContactCard } from '../components/ContactCard';
import { Colors } from '../constants/Colors';
import { Star } from 'lucide-react-native';
import { SearchBar } from '../components/SearchBar';
import { useState, useMemo } from 'react';

const FavouritesScreen = () => {
    const { contacts, updateContactImage, toggleFavourite, loading } = useContacts();
    const [searchQuery, setSearchQuery] = useState('');
    const [showFav, setShowFav] = useState(false);

    const favourites = useMemo(() => {
        return contacts.filter(c => c.isFavourite);
    }, [contacts]);

    const toggleFav = () => setShowFav(prev => !prev)

    const filteredFavourites = useMemo(() => {
        if (!searchQuery.trim()) return favourites;

        const query = searchQuery.toLowerCase();
        return favourites.filter(contact =>
            contact.name.toLowerCase().includes(query) ||
            contact.phoneNumber.toLowerCase().includes(query)
        );
    }, [favourites, searchQuery]);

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
                    <Text style={styles.title}>Favourites</Text>
                    <Text style={styles.subtitle}>{favourites.length} contacts</Text>
                </View>
                <TouchableOpacity style={[styles.headerIcon, { backgroundColor: '#FFFBEB' }]} onPress={toggleFav}>
                    <Star size={24} color={Colors.light.favourite} fill={Colors.light.favourite} />
                </TouchableOpacity>
            </View>
            <SearchBar
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search favourites..."
            />

            {filteredFavourites.length > 0 ? (
                <FlatList
                    data={filteredFavourites}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.listContent}
                    columnWrapperStyle={styles.columnWrapper}
                    renderItem={({ item }) => (
                        <ContactCard
                            contact={item}
                            size="large"
                            onUpdateImage={updateContactImage}
                            onToggleFavourite={toggleFavourite}
                            hideFav={showFav}
                        />
                    )}
                />

            ) : (
                <View style={styles.emptyState}>
                    <Star size={64} color={Colors.light.border} />
                    <Text style={styles.emptyText}>No favourites yet</Text>
                    <Text style={styles.emptySubtext}>Mark contacts as favourites to see them here.</Text>
                </View>
            )}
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
        backgroundColor: '#F1F5F9',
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
        paddingHorizontal: 12,
        paddingBottom: 16,
    },

    columnWrapper: {
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: Colors.light.text,
        marginTop: 16,
    },
    emptySubtext: {
        fontSize: 14,
        color: Colors.light.secondary,
        textAlign: 'center',
        marginTop: 8,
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

export default FavouritesScreen;
