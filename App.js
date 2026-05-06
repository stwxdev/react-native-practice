import { useState } from 'react'; 
import {SafeAreaView,  StyleSheet, Text, View } from 'react-native';
import MapView from 'react-native-maps'; 
import { Marker } from 'react-native-maps'; 
import { Card } from 'react-native-paper';
import AssetExample from './components/AssetExample';

export default function App() { 

  const [points, setPoints] = useState([]) 

  const initialRegion = { 
  latitude: 49.23278000, 
  longitude: 28.48097000, 
  latitudeDelta: 0.005, 
  longitudeDelta: 0.005 
  }

  const apiUrl = "https://api.openchargemap.io/v3/poi/"
  const apiKey = "edca4116-8cbf-4002-84f6-00e986615f7b" 

  async function loadPoints(region, setPoints) { 
  const resp = await  fetch(`${apiUrl}?output=json&key=${apiKey}&latitude=${region.latitude}&longitude=${region.longitude}&distance=10`) 

  if (!resp.ok) 
    throw Error("Wrong response code from server: " + resp.status) 

  const chargers = await resp.json() 

  const markers = chargers.map(charger => { 
    return {    
      title: charger.AddressInfo.Title, 
      latitude: charger.AddressInfo.Latitude, 
      longitude: charger.AddressInfo.Longitude, 
    } 
  }); 

  setPoints(markers) 
  }

 return ( 
   <SafeAreaView> 
     <MapView 
      style={{ width: '100%', height: '100%' }}        
      initialRegion={initialRegion}
      onRegionChangeComplete={(region) => loadPoints(region, setPoints) }
     > 
     {
       points.map(p => 
         <Marker coordinate={p} title={p.title} />
       ) 
     } 
     </MapView> 
   </SafeAreaView> 
 ); 
}