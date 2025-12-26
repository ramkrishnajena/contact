import * as Contacts from 'expo-contacts';

export interface Contact extends Contacts.Contact {
    id: string;
    isFavourite?: boolean;
}

export type RootStackParamList = {
    AllContacts: undefined;
    Favourites: undefined;
};
