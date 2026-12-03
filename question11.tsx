// To implement a fade-in animation using React Native's Animated API.

import React, { useEffect, useRef } from 'react'; 
import { View, Text, Animated } from 'react-native'; 
 
export default function App() { 
  const fade = useRef(new Animated.Value(0)).current; 
 
  useEffect(() => { 
    Animated.timing(fade, { 
      toValue: 1, 
      duration: 2000, 
      useNativeDriver: true 
    }).start(); 
  }, [fade]); 
 
  return ( 
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}> 
      <Animated.View style={{ opacity: fade, padding: 25, backgroundColor: 'skyblue' }}> 
        <Text style={{ fontSize: 24 }}>Welcome to React Native!</Text> 
      </Animated.View> 
    </View> 
  ); 
}
