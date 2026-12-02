// To create a reusable React Native component and pass student information using props.

import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native'; 
 
function StudentCard({ name, rollNo, course }) { 
  return ( 
    <View style={styles.card}> 
      <Text style={styles.name}>{name}</Text> 
      <Text>Roll No: {rollNo}</Text> 
      <Text>Course: {course}</Text> 
    </View> 
  ); 
} 
 
export default function App() { 
  return ( 
    <View style={styles.container}> 
      <StudentCard name="Aarav" rollNo="101" course="CSE" /> 
      <StudentCard name="Priya" rollNo="102" course="IT" /> 
    </View> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  container: { flex: 1, padding: 20, paddingTop: 60 }, 
  card: { padding: 18, marginBottom: 12, marginTop : 12, backgroundColor: '#e8f0ff', borderRadius: 10 }, 
  name: { fontSize: 20, fontWeight: 'bold' } 
});
