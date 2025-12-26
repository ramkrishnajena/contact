import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Users, Star } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';

import { AllContactsScreen } from './src/screens/AllContactsScreen';
import { FavouritesScreen } from './src/screens/FavouritesScreen';
import { useContacts } from './src/hooks/useContacts';
import { Colors } from './src/theme/colors';
import { RootStackParamList } from './src/types/contact';

const Tab = createBottomTabNavigator<RootStackParamList>();

export default function App() {
  const {
    contacts,
    favourites,
    loading,
    toggleFavourite,
    updateContactPhoto,
    refreshContacts
  } = useContacts();

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              if (route.name === 'AllContacts') {
                return <Users size={size} color={color} />;
              } else if (route.name === 'Favourites') {
                return <Star size={size} color={color} fill={focused ? color : 'transparent'} />;
              }
            },
            tabBarActiveTintColor: Colors.primary,
            tabBarInactiveTintColor: Colors.textSecondary,
            headerShown: false,
            tabBarHideOnKeyboard: true,
            tabBarStyle: {
              borderTopWidth: 0,
              elevation: 0,
              shadowOpacity: 0,
              backgroundColor: Colors.surface,
              paddingBottom: 8,
              paddingTop: 8,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '500',
            },
          })}
        >
          <Tab.Screen name="Favourites" options={{ title: 'Favourites' }}>
            {() => (
              <FavouritesScreen
                favourites={favourites}
                toggleFavourite={toggleFavourite}
                onUpdatePhoto={updateContactPhoto}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="AllContacts" options={{ title: 'Contacts' }}>
            {() => (
              <AllContactsScreen
                contacts={contacts}
                loading={loading}
                toggleFavourite={toggleFavourite}
                onUpdatePhoto={updateContactPhoto}
                refreshContacts={refreshContacts}
              />
            )}
          </Tab.Screen>

        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
