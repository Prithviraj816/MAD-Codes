// To fetch posts from a public REST API and display their titles in a FlatList.

import React, { useEffect, useState } from 'react'; 
import { View, Text, FlatList } from 'react-native'; 
 
export default function App() { 
  const [posts, setPosts] = useState([]); 
 
  useEffect(() => { 
    fetch('https://jsonplaceholder.typicode.com/posts') 
      .then(response => response.json()) 
      .then(data => setPosts(data)) 
      .catch(error => console.log(error)); 
  }, []); 
 
  return ( 
    <View style={{ flex: 1, padding: 20, paddingTop: 50 }}> 
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Post Titles</Text> 
      <FlatList 
        data={posts} 
        keyExtractor={item => item.id.toString()} 
        renderItem={({ item }) => <Text style={{ padding: 12, borderBottomWidth: 1 }}>{item.title}</Text>} 
      /> 
    </View> 
  ); 
}
