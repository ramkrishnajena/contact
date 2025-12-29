import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { File, Directory, Paths } from 'expo-file-system';
import { Contact } from '../types/contact';
import { Colors } from '../constants/Colors';
import { Camera, User, Star, Phone } from 'lucide-react-native';

interface ContactCardProps {
    contact: Contact;
    size?: 'normal' | 'large';
    onUpdateImage: (id: string, uri: string) => void;
    onToggleFavourite?: (id: string) => void;
    hideFav?: boolean
}


export const ContactCard: React.FC<ContactCardProps> = ({
    contact,
    size = 'normal',
    onUpdateImage,
    onToggleFavourite,
    hideFav = true
}) => {
    const isLarge = size === 'large';
    const imgSize = isLarge ? 130 : 60;

    const pickImage = async () => {
        if (isLarge) {
            handleCall();
            return;
        }
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to make this work!');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1, // Maintain high quality
        });

        if (!result.canceled && result.assets[0].uri) {
            try {
                const sourceUri = result.assets[0].uri;
                const filename = sourceUri.split('/').pop() || `image_${Date.now()}.jpg`;

                // Use new FileSystem API with File and Directory classes
                const sourceFile = new File(sourceUri);
                const destDirectory = new Directory(Paths.document);
                const destFile = new File(destDirectory, filename);

                await sourceFile.copy(destFile);

                onUpdateImage(contact.id, destFile.uri);
            } catch (e) {
                console.error('Failed to copy image', e);
                // Fallback to original URI if copy fails
                onUpdateImage(contact.id, result.assets[0].uri);
            }
        }
    };

    const handleCall = () => {
        const phoneNumber = contact.phoneNumber.replace(/[^0-9+]/g, ''); // Remove formatting
        Linking.openURL(`tel:${phoneNumber}`);
    };

    return (
        <View style={[styles.card, isLarge && styles.cardLarge]} >
            <View>
                {onToggleFavourite && isLarge && hideFav && (
                    <TouchableOpacity onPress={() => onToggleFavourite(contact.id)} style={[styles.star, isLarge && styles.starClass]}>
                        <Star
                            size={25}
                            fill={contact.isFavourite ? Colors.light.favourite : 'transparent'}
                            color={contact.isFavourite ? Colors.light.favourite : Colors.light.tabIconDefault}
                        />
                    </TouchableOpacity>
                )}
                <TouchableOpacity
                    onPress={pickImage}
                    activeOpacity={0.8}
                    style={[styles.imageContainer, { width: imgSize, height: imgSize, borderRadius: imgSize / 2 }]}
                >
                    {contact.imageUri ? (
                        <Image source={{ uri: contact.imageUri }} style={[styles.image, { borderRadius: imgSize / 2 }]} />
                    ) : (
                        <View style={[styles.placeholder, { borderRadius: imgSize / 2 }]}>
                            <User size={imgSize * 0.5} color={Colors.light.tabIconDefault} />
                        </View>
                    )}

                </TouchableOpacity>
                {!isLarge && <TouchableOpacity style={{ zIndex: 99 }} onPress={pickImage}
                    activeOpacity={0.8}>
                    <View style={isLarge ? styles.bigCameraIcon : styles.cameraIcon}>
                        <Camera size={isLarge ? 20 : 10} color="white" />
                    </View>
                </TouchableOpacity>
                }
            </View>
            <View style={styles.content}>
                <View style={styles.headerRow}>
                    <Text style={[styles.name, isLarge && styles.nameLarge]} >{contact.name}</Text>
                    {onToggleFavourite && !isLarge && (
                        <TouchableOpacity onPress={() => onToggleFavourite(contact.id)} style={[styles.star, isLarge && styles.starClass]}>
                            <Star
                                size={25}
                                fill={contact.isFavourite ? Colors.light.favourite : 'transparent'}
                                color={contact.isFavourite ? Colors.light.favourite : Colors.light.tabIconDefault}
                            />
                        </TouchableOpacity>
                    )}
                    {!isLarge && <TouchableOpacity style={[styles.smallPhone]} onPress={handleCall}>
                        <Phone size={isLarge ? 22 : 14} color={Colors.light.secondary} />
                    </TouchableOpacity>}
                </View>
                {/* {isLarge && <TouchableOpacity style={[styles.phoneClass]} onPress={handleCall}>
                    <Phone size={isLarge ? 22 : 14} color={Colors.light.secondary} />
                </TouchableOpacity>} */}
                {!isLarge && <Text style={[styles.phone, isLarge && styles.phoneLarge]}>{contact.phoneNumber}</Text>}

            </View>
        </View >
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.light.card,
        padding: 20,
        marginHorizontal: 5,
        marginVertical: 6,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
        borderWidth: 1,
        borderColor: Colors.light.border,
    },
    cardLarge: {
        flexDirection: 'column',
        padding: 10,
        marginVertical: 10,
        alignItems: 'center',
        textAlign: 'center',
    },
    imageContainer: {
        position: 'relative',
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        zIndex: 2
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholder: {
        width: '100%',
        height: '100%',
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 9
    },
    cameraIcon: {
        position: 'absolute',
        bottom: -2,
        right: -5,
        backgroundColor: Colors.light.tint,
        padding: 4,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'white',
        zIndex: 999
    },
    bigCameraIcon: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: Colors.light.tint,
        padding: 4,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: 'white',
        zIndex: 999
    },
    content: {
        flex: 1,
        marginLeft: 16,

    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    name: {
        fontSize: 16,
        fontWeight: '600',
        color: Colors.light.text,
        marginBottom: 2,
    },
    nameLarge: {
        fontSize: 18,
        marginTop: 16,
        textAlign: 'center',
    },
    starClass: {
        position: 'absolute',
        top: -5,
        right: -5
    },
    star: {
        position: 'absolute',
        top: 5,
        right: 0
    },
    phoneRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    phoneIcon: {
        marginRight: 6,
    },
    phoneClass: {
        position: 'absolute',
        fontSize: 40,
        left: -10,
        top: 25,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        borderRadius: 5
    },
    smallPhone: {
        position: 'absolute',
        fontSize: 40,
        right: 50,
        top: 0,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        borderRadius: 5
    },

    phone: {
        fontSize: 14,
        color: Colors.light.secondary,
        flex: 1
    },
    phoneLarge: {
        fontSize: 16,
        textAlign: 'center',
        marginTop: 4,
    },
});
