// To implement screen navigation using React Navigation and a Bottom Tab Navigator.

// Install: npm install @react-navigation/native @react-navigation/bottom-tabs 
// Expo dependencies: npx expo install react-native-screens react-native-safe-area-context 
 
import React from 'react'; 
import { View, Text } from 'react-native'; 
import { NavigationContainer } from '@react-navigation/native'; 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
 
const Tab = createBottomTabNavigator(); 
 
function HomeScreen() { 
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Home Screen</Text></View>; 
} 
function ProfileScreen() { 
  return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>Profile 
Screen</Text></View>; 
} 
 
export default function App() { 
  return ( 
    <NavigationContainer> 
      <Tab.Navigator> 
        <Tab.Screen name="Home" component={HomeScreen} /> 
        <Tab.Screen name="Profile" component={ProfileScreen} /> 
      </Tab.Navigator> 
    </NavigationContainer> 
  ); 
} 
