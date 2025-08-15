import 'react-native-url-polyfill/auto';
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UnitSelection from './components/UnitSelection';
import UnitDashboard from './components/UnitDashboard';
import RoomDetail from './components/RoomDetail';
import seedRooms from './utils/seedRooms';
import { Platform } from 'react-native';

if (Platform.OS === 'web') {
  if (typeof setImmediate === 'undefined') {
    global.setImmediate = (fn, ...args) => setTimeout(fn, 0, ...args);
  }
  if (typeof clearImmediate === 'undefined') {
    global.clearImmediate = (id) => clearTimeout(id);
  }
}

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    (async () => {
      try {
        await seedRooms();
      } catch (e) {
        console.log('seed error', e.message);
      }
    })();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{ headerStyle: { backgroundColor: '#0f172a' }, headerTintColor: 'white' }}
      >
        <Stack.Screen name="Units" component={UnitSelection} />
        <Stack.Screen name="Dashboard" component={UnitDashboard} />
        <Stack.Screen name="RoomDetail" component={RoomDetail} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
