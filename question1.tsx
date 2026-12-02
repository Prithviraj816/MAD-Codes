 // To develop a Student Profile screen using React Native components such as View, Text, and Image.

import React from 'react'; 
import { View, Text, Image, StyleSheet } from 'react-native'; 
 
export default function App() { 
  return ( 
    <View style={styles.container}> 
      <Image 
        source={{ uri: 'https://i.pravatar.cc/200' }} 
        style={styles.photo} 
      /> 
      <Text style={styles.name}>Rahul Sharma</Text> 
      <Text>Roll No: 101</Text> 
      <Text>Course: B.Tech Computer Science</Text> 
      <Text>College: PCU</Text> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }, 
  photo: { width: 130, height: 130, borderRadius: 65, marginBottom: 15 }, 
  name: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 } 
});
