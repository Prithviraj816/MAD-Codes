// To retrieve previously stored user data from AsyncStorage and display it in the application.

// Install: npx expo install @react-native-async-storage/async-storage 
 
import React, { useEffect, useState } from 'react'; 
import { View, Text, Button } from 'react-native'; 
import AsyncStorage from '@react-native-async-storage/async-storage'; 
 
export default function App() { 
  const [theme, setTheme] = useState('No saved preference'); 
 
  const loadPreference = async () => { 
    const value = await AsyncStorage.getItem('theme'); 
    setTheme(value || 'No saved preference'); 
  }; 
 
  useEffect(() => { loadPreference(); }, []); 
 
  return ( 
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 15 }}> 
      <Text style={{ fontSize: 22 }}>Saved Theme: {theme}</Text> 
      <Button title="Load Saved Preference" onPress={loadPreference} /> 
    </View> 
  ); 
}
