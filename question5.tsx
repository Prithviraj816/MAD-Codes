//  To develop a dynamic course list using ScrollView and JavaScript array methods.

import React from 'react'; 
import { View, Text, ScrollView, StyleSheet } from 'react-native'; 
 
const courses = ['React Native', 'Python', 'Java', 'Database Management', 'Computer Networks']; 
 
export default function App() { 
  return ( 
    <ScrollView style={styles.container}> 
      <Text style={styles.heading}>Available Courses</Text> 
      {courses.map((course, index) => ( 
        <View key={index} style={styles.item}> 
          <Text>{index + 1}. {course}</Text> 
        </View> 
      ))} 
    </ScrollView> 
  ); 
} 
 
const styles = StyleSheet.create({ 
  container: { flex: 1, padding: 20, paddingTop: 50 }, 
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 }, 
  item: { padding: 16, backgroundColor: '#e8f0ff', marginBottom: 10, borderRadius: 8 } 
});
