// To retrieve JSON data from an API and display records using FlatList.

import React, { useEffect, useState } from 'react'; 
import { View, Text, FlatList } from 'react-native'; 
 
export default function App() { 
  const [users, setUsers] = useState([]); 
 
  useEffect(() => { 
    fetch('https://jsonplaceholder.typicode.com/users') 
      .then(response => response.json()) 
      .then(data => setUsers(data)) 
      .catch(error => console.log(error)); 
  }, []); 
 
  return ( 
    <View style={{ flex: 1, padding: 20, paddingTop: 50 }}> 
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>User List</Text> 
      <FlatList 
        data={users} 
        keyExtractor={item => item.id.toString()} 
        renderItem={({ item }) => ( 
          <View style={{ padding: 12, borderBottomWidth: 1 }}> 
            <Text style={{ fontWeight: 'bold' }}>{item.name}</Text> 
            <Text>{item.email}</Text> 
          </View> 
        )} 
      /> 
    </View> 
  ); 
} 
