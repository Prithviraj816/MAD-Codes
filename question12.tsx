// To create an animated user interface with a button that triggers or replays an animation.

import React, { useRef } from 'react'; 
import { View, Text, Button, Animated } from 'react-native'; 
 
export default function App() { 
  const fade = useRef(new Animated.Value(0)).current; 
 
  const startAnimation = () => { 
    fade.setValue(0); 
    Animated.timing(fade, { 
      toValue: 1, 
      duration: 1500, 
      useNativeDriver: true 
    }).start(); 
  }; 
 
  return ( 
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 25 }}> 
      <Animated.View style={{ opacity: fade, padding: 20, backgroundColor: 'lightgreen' }}> 
        <Text style={{ fontSize: 22 }}>Animated Text</Text> 
      </Animated.View> 
      <Button title="Play Animation" onPress={startAnimation} /> 
    </View> 
  ); 
} 
