//  To fetch data from a public REST API using JavaScript fetch() and display the response in the application.

import React, { useEffect, useState } from 'react'; 
import { View, Text, Button, ActivityIndicator } from 'react-native'; 
 
export default function App() { 
  const [post, setPost] = useState(null); 
  const [loading, setLoading] = useState(false); 
 
  const getPost = async () => { 
    setLoading(true); 
    try { 
      const response = await fetch('https://jsonplaceholder.typicode.com/posts/1'); 
      const data = await response.json(); 
      setPost(data); 
    } catch (error) { 
      console.log(error); 
    } 
    setLoading(false); 
  }; 
 
  useEffect(() => { getPost(); }, []); 
 
  return ( 
    <View style={{ flex: 1, padding: 25, paddingTop: 60 }}> 
      <Button title="Fetch Post" onPress={getPost} /> 
      {loading ? <ActivityIndicator /> : post && ( 
        <> 
          <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 20 }}>{post.title}</Text> 
          <Text>{post.body}</Text> 
        </> 
      )} 
    </View> 
  ); 
} 
