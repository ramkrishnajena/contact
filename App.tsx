import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ContactProvider } from './src/context/ContactContext';
import { TabNavigator } from './src/navigation/TabNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <ContactProvider>
        <NavigationContainer>
          <TabNavigator />
        </NavigationContainer>
      </ContactProvider>
    </SafeAreaProvider>
  );
}
