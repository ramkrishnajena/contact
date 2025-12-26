import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Linking, Alert } from 'react-native';
import { Star, Phone, Mail, MessageSquare, Camera } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { Contact } from '../types/contact';
import { Colors, Spacing } from '../theme/colors';

interface ContactCardProps {
    contact: Contact;
    onToggleFavourite: (id: string) => void;
    onUpdatePhoto?: (id: string, uri: string) => void;
}

export const ContactCard: React.FC<ContactCardProps> = ({ contact, onToggleFavourite, onUpdatePhoto }) => {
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

    const pickImage = async () => {
        if (!onUpdatePhoto) return;

        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Denied', 'We need permission to access your gallery to upload a photo.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled && result.assets[0].uri) {
            onUpdatePhoto(contact.id, result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.imageContainer}
                onPress={pickImage}
                activeOpacity={0.8}
            >
                {contact.imageAvailable && contact.image?.uri ? (
                    <View>
                        <Image source={{ uri: contact.image.uri }} style={styles.image} />
                        <View style={styles.cameraBadge}>
                            <Camera size={10} color={Colors.card} />
                        </View>
                    </View>
                ) : (
                    <View style={styles.placeholderImage}>
                        <Text style={styles.initialsText}>{initials}</Text>
                        <View style={styles.cameraBadge}>
                            <Camera size={10} color={Colors.card} />
                        </View>
                    </View>
                )}
            </TouchableOpacity>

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
                    size={22}
                    fill={contact.isFavourite ? Colors.favourite : 'transparent'}
                    color={contact.isFavourite ? Colors.favourite : Colors.border}
                />
            </TouchableOpacity>

            <View style={styles.actionButtons}>
                {phoneNumber !== 'No number' && (
                    <>
                        <TouchableOpacity
                            onPress={() => Linking.openURL(`tel:${phoneNumber}`)}
                            style={styles.actionButton}
                        >
                            <Phone size={18} color={Colors.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => Linking.openURL(`sms:${phoneNumber}`)}
                            style={[styles.actionButton, { marginLeft: 8 }]}
                        >
                            <MessageSquare size={18} color={Colors.secondary} />
                        </TouchableOpacity>
                    </>
                )}
            </View>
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
    actionButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: Spacing.sm,
    },
    actionButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: Colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cameraBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: Colors.primary,
        width: 18,
        height: 18,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: Colors.card,
    },
});
