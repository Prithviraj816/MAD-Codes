// To create a course attendance application with an interactive button to increment attendance.

import React, { useState } from 'react'; 
import { View, Text, Button, StyleSheet } from 'react-native'; 
 
export default function App() { 
  const [count, setCount] = useState(0); 
 
  return ( 
    <View style={styles.container}> 
      <Text style={styles.heading}>React Native Attendance</Text> 
      <Text style={styles.count}>Classes Attended: {count}</Text> 
      <Button title="Mark Attendance" onPress={() => setCount(count + 1)} /> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }, 
  heading: { fontSize: 22, fontWeight: 'bold' }, 
  count: { fontSize: 20 } 
});
