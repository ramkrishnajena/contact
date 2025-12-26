import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Contacts from 'expo-contacts';
import { Contact } from '../types/contact';

interface ContactContextType {
    contacts: Contact[];
    updateContactImage: (id: string, imageUri: string) => Promise<void>;
    toggleFavourite: (id: string) => Promise<void>;
    loading: boolean;
}

const ContactContext = createContext<ContactContextType | undefined>(undefined);

const STORAGE_KEY = '@contacts_storage';
const FAVOURITES_KEY = '@favourites_storage';

export const ContactProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);

    const loadContacts = useCallback(async () => {
        try {
            // Request permission to access contacts
            const { status } = await Contacts.requestPermissionsAsync();

            if (status !== 'granted') {
                console.log('Permission to access contacts was denied');
                setLoading(false);
                return;
            }

            // Fetch contacts from device
            const { data } = await Contacts.getContactsAsync({
                fields: [
                    Contacts.Fields.Name,
                    Contacts.Fields.PhoneNumbers,
                    Contacts.Fields.Image,
                ],
            });

            // Load stored favourites and images
            const storedData = await AsyncStorage.getItem(STORAGE_KEY);
            const storedMap: Record<string, { isFavourite?: boolean; imageUri?: string }> = storedData
                ? JSON.parse(storedData)
                : {};

            // Map device contacts to app Contact interface
            const mappedContacts: Contact[] = data
                .filter(contact => contact.phoneNumbers && contact.phoneNumbers.length > 0)
                .map(contact => {
                    const name = contact.name ||
                        `${contact.firstName || ''} ${contact.lastName || ''}`.trim() ||
                        'Unknown';
                    const phoneNumber = contact.phoneNumbers?.[0]?.number || 'No phone';
                    const deviceImageUri = contact.imageAvailable ? contact.image?.uri : null;

                    const stored = storedMap[contact.id];

                    return {
                        id: contact.id,
                        name,
                        phoneNumber,
                        imageUri: stored?.imageUri || deviceImageUri,
                        isFavourite: stored?.isFavourite || false,
                    };
                });

            setContacts(mappedContacts);
        } catch (e) {
            console.error('Failed to load contacts', e);
        } finally {
            setLoading(false);
        }
    }, []);

    const saveContactData = async (newContacts: Contact[]) => {
        try {
            // Store only favourites and custom images
            const dataToStore: Record<string, { isFavourite?: boolean; imageUri?: string }> = {};

            newContacts.forEach(contact => {
                if (contact.isFavourite || contact.imageUri) {
                    dataToStore[contact.id] = {
                        isFavourite: contact.isFavourite,
                        imageUri: contact.imageUri || undefined,
                    };
                }
            });

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dataToStore));
            setContacts(newContacts);
        } catch (e) {
            console.error('Failed to save contact data', e);
        }
    };

    const updateContactImage = async (id: string, imageUri: string) => {
        const newContacts = contacts.map(c =>
            c.id === id ? { ...c, imageUri } : c
        );
        await saveContactData(newContacts);
    };

    const toggleFavourite = async (id: string) => {
        const newContacts = contacts.map(c =>
            c.id === id ? { ...c, isFavourite: !c.isFavourite } : c
        );
        await saveContactData(newContacts);
    };

    useEffect(() => {
        loadContacts();
    }, [loadContacts]);

    return (
        <ContactContext.Provider value={{ contacts, updateContactImage, toggleFavourite, loading }}>
            {children}
        </ContactContext.Provider>
    );
};

export const useContacts = () => {
    const context = useContext(ContactContext);
    if (!context) {
        throw new Error('useContacts must be used within a ContactProvider');
    }
    return context;
};
