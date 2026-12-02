//  To create a simple interactive application using TextInput, buttons, and state to accept and display user input.

import React, { useState } from 'react'; 
import { View, Text, TextInput, Button, StyleSheet } from 'react-native'; 
 
export default function App() { 
  const [name, setName] = useState(''); 
  const [displayName, setDisplayName] = useState(''); 
 
  return ( 
    <View style={styles.container}> 
      <Text style={styles.heading}>Enter Your Name</Text> 
      <TextInput 
        style={styles.input} 
        placeholder="Type your name" 
        value={name} 
        onChangeText={setName} 
      /> 
      <Button title="Submit" onPress={() => setDisplayName(name)} /> 
      <Text style={styles.result}>Hello, {displayName}</Text> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  container: { flex: 1, justifyContent: 'center', padding: 25 }, 
  heading: { fontSize: 22, marginBottom: 15 }, 
  input: { borderWidth: 1, borderColor: '#888', padding: 12, marginBottom: 15, borderRadius: 6 }, 
  result: { fontSize: 20, marginTop: 20 } 
});
