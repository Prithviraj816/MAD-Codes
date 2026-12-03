// To access the device camera by requesting the appropriate permission using Expo Camera.

// Install: npx expo install expo-camera 
 
import React, { useState } from 'react'; 
import { View, Text, Button } from 'react-native'; 
import { CameraView, useCameraPermissions } from 'expo-camera'; 
 
export default function App() { 
  const [permission, requestPermission] = useCameraPermissions(); 
 
  if (!permission) return <View />; 
 
  if (!permission.granted) { 
    return ( 
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}> 
        <Text>Camera permission is required.</Text> 
        <Button title="Allow Camera" onPress={requestPermission} /> 
      </View> 
    ); 
  } 
 
  return ( 
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}> 
      <Text>Camera permission granted!</Text> 
      <Text>You can now use the camera in this app.</Text> 
    </View> 
  ); 
}
