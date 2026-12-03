// To store user preferences locally using AsyncStorage.

// Install: npx expo install @react-native-async-storage/async-storage 
 
import React, { useState } from 'react'; 
import { View, Text, Button } from 'react-native'; 
import AsyncStorage from '@react-native-async-storage/async-storage'; 
 
export default function App() { 
  const [theme, setTheme] = useState('Light'); 
 
  const savePreference = async () => { 
    await AsyncStorage.setItem('theme', theme); 
    alert('Preference saved!'); 
  }; 
 
  return ( 
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 15 }}> 
      <Text style={{ fontSize: 22 }}>Selected Theme: {theme}</Text> 
      <Button title="Select Light Theme" onPress={() => setTheme('Light')} /> 
      <Button title="Select Dark Theme" onPress={() => setTheme('Dark')} /> 
      <Button title="Save Preference" onPress={savePreference} /> 
    </View> 
  ); 
}
