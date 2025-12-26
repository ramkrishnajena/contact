import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Users, Star } from 'lucide-react-native';
import AllContactsScreen from '../screens/AllContactsScreen';
import FavouritesScreen from '../screens/FavouritesScreen';
import { Colors } from '../constants/Colors';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: 'white',
                    borderTopWidth: 1,
                    borderTopColor: Colors.light.border,
                    elevation: 0,
                    shadowOpacity: 0,
                },
                tabBarActiveTintColor: Colors.light.tint,
                tabBarInactiveTintColor: Colors.light.tabIconDefault,
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '500',
                },
            }}
        >
            <Tab.Screen
                name="Favourites"
                component={FavouritesScreen}
                options={{
                    tabBarLabel: 'Favourites',
                    tabBarIcon: ({ color, size }) => <Star color={color} size={size} />,
                }}
            />
            <Tab.Screen
                name="All"
                component={AllContactsScreen}
                options={{
                    tabBarLabel: 'All Contacts',
                    tabBarIcon: ({ color, size }) => <Users color={color} size={size} />,
                }}
            />

        </Tab.Navigator>
    );
};
