import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Star, Phone, Mail } from 'lucide-react-native';
import { Contact } from '../types/contact';
import { Colors, Spacing } from '../theme/colors';

interface ContactCardProps {
    contact: Contact;
    onToggleFavourite: (id: string) => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({ contact, onToggleFavourite }) => {
    const phoneNumber = contact.phoneNumbers?.[0]?.number || 'No number';
    const email = contact.emails?.[0]?.email;

    const initials = contact.name
        ? contact.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .slice(0, 2)
            .toUpperCase()
        : '?';

    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                {contact.imageAvailable && contact.image?.uri ? (
                    <Image source={{ uri: contact.image.uri }} style={styles.image} />
                ) : (
                    <View style={styles.placeholderImage}>
                        <Text style={styles.initialsText}>{initials}</Text>
                    </View>
                )}
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.nameText} numberOfLines={1}>
                    {contact.name}
                </Text>
                <View style={styles.detailRow}>
                    <Phone size={14} color={Colors.textSecondary} style={styles.icon} />
                    <Text style={styles.detailText}>{phoneNumber}</Text>
                </View>
                {email && (
                    <View style={styles.detailRow}>
                        <Mail size={14} color={Colors.textSecondary} style={styles.icon} />
                        <Text style={styles.detailText} numberOfLines={1}>{email}</Text>
                    </View>
                )}
            </View>

            <TouchableOpacity
                onPress={() => onToggleFavourite(contact.id)}
                style={styles.favouriteButton}
                activeOpacity={0.7}
            >
                <Star
                    size={24}
                    fill={contact.isFavourite ? Colors.favourite : 'transparent'}
                    color={contact.isFavourite ? Colors.favourite : Colors.border}
                />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        backgroundColor: Colors.card,
        marginHorizontal: Spacing.md,
        marginVertical: Spacing.xs,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    imageContainer: {
        marginRight: Spacing.md,
    },
    image: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    placeholderImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.primary + '20', // Add transparency
        alignItems: 'center',
        justifyContent: 'center',
    },
    initialsText: {
        color: Colors.primary,
        fontSize: 18,
        fontWeight: 'bold',
    },
    infoContainer: {
        flex: 1,
    },
    nameText: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 4,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
    },
    icon: {
        marginRight: 4,
    },
    detailText: {
        fontSize: 14,
        color: Colors.textSecondary,
    },
    favouriteButton: {
        padding: Spacing.sm,
    },
});
