//  To fetch API data and implement loading and error handling while displaying the results.

import React, { useEffect, useState } from 'react'; 
import { View, Text, FlatList, ActivityIndicator } from 'react-native'; 
 
export default function App() { 
  const [posts, setPosts] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(''); 
 
  useEffect(() => { 
    fetch('https://jsonplaceholder.typicode.com/posts') 
      .then(response => { 
        if (!response.ok) throw new Error('Could not load data'); 
        return response.json(); 
      }) 
      .then(data => setPosts(data)) 
      .catch(err => setError(err.message)) 
      .finally(() => setLoading(false)); 
  }, []); 
 
  if (loading) return <ActivityIndicator size="large" style={{ flex: 1 }} />; 
  if (error) return <Text style={{ padding: 25 }}>Error: {error}</Text>; 
 
  return ( 
    <View style={{ flex: 1, padding: 20, paddingTop: 50 }}> 
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Posts</Text> 
      <FlatList 
        data={posts} 
        keyExtractor={item => item.id.toString()} 
        renderItem={({ item }) => <Text style={{ padding: 10 }}>{item.title}</Text>} 
      /> 
    </View> 
  ); 
}
