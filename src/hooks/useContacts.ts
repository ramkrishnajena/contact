import { useState, useEffect, useCallback } from 'react';
import * as Contacts from 'expo-contacts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Contact } from '../types/contact';

const FAVOURITES_KEY = '@contact_app_favourites';

export const useContacts = () => {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const loadContacts = useCallback(async () => {
        try {
            setLoading(true);
            const { status } = await Contacts.requestPermissionsAsync();

            if (status === 'granted') {
                const { data } = await Contacts.getContactsAsync({
                    fields: [
                        Contacts.Fields.Emails,
                        Contacts.Fields.PhoneNumbers,
                        Contacts.Fields.Image,
                        Contacts.Fields.FirstName,
                        Contacts.Fields.LastName,
                    ],
                });

                // Load favourites from AsyncStorage
                const favouritesJson = await AsyncStorage.getItem(FAVOURITES_KEY);
                const favouriteIds = favouritesJson ? JSON.parse(favouritesJson) : [];

                const processedContacts = data
                    .filter(contact => contact.id)
                    .map(contact => ({
                        ...contact,
                        id: contact.id!,
                        isFavourite: favouriteIds.includes(contact.id!),
                    }))
                    .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

                setContacts(processedContacts);
            } else {
                setError('Permission to access contacts was denied');
            }
        } catch (err) {
            setError('Failed to fetch contacts');
            console.error(err);
        } finally {
            setLoading(false);
        }
    }, []);

    const toggleFavourite = async (contactId: string) => {
        const updatedContacts = contacts.map(c => {
            if (c.id === contactId) {
                return { ...c, isFavourite: !c.isFavourite };
            }
            return c;
        });

        setContacts(updatedContacts);

        const favouriteIds = updatedContacts
            .filter(c => c.isFavourite)
            .map(c => c.id);

        await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favouriteIds));
    };

    const updateContactPhoto = async (contactId: string, imageUri: string) => {
        try {
            await Contacts.updateContactAsync({
                id: contactId,
                [Contacts.Fields.Image]: { uri: imageUri },
            });
            // Reload contacts after update
            await loadContacts();
            return true;
        } catch (err) {
            console.error('Failed to update contact photo:', err);
            return false;
        }
    };

    useEffect(() => {
        loadContacts();
    }, [loadContacts]);

    const favourites = contacts.filter(c => c.isFavourite);

    return {
        contacts,
        favourites,
        loading,
        error,
        toggleFavourite,
        updateContactPhoto,
        refreshContacts: loadContacts,
    };
};
