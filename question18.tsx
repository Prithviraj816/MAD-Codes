// To capture a photograph using the device camera and display the captured image in the application.

// Install: npx expo install expo-camera 
 
import React, { useRef, useState } from 'react'; 
import { View, Text, Button, Image } from 'react-native'; 
import { CameraView, useCameraPermissions } from 'expo-camera'; 
 
export default function App() { 
  const [permission, requestPermission] = useCameraPermissions(); 
  const [photo, setPhoto] = useState(null); 
  const cameraRef = useRef(null); 
 
  if (!permission) return <View />; 
 
  if (!permission.granted) { 
    return ( 
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}> 
        <Text>Camera permission is required.</Text> 
        <Button title="Allow Camera" onPress={requestPermission} /> 
      </View> 
    ); 
  } 
 
  const takePhoto = async () => { 
    const result = await cameraRef.current.takePictureAsync(); 
    setPhoto(result.uri); 
  }; 
 
  return ( 
    <View style={{ flex: 1, paddingTop: 50 }}> 
      {photo ? ( 
        <> 
          <Image source={{ uri: photo }} style={{ flex: 1, margin: 15 }} /> 
          <Button title="Take Another Photo" onPress={() => setPhoto(null)} /> 
        </> 
      ) : ( 
        <> 
          <CameraView ref={cameraRef} style={{ flex: 1 }} /> 
          <Button title="Capture Photo" onPress={takePhoto} /> 
        </> 
      )} 
    </View> 
}
); 
