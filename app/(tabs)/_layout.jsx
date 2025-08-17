import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
export default function TabLayout() {
  return (
   <Tabs screenOptions={{headerShown:false}}>
    <Tabs.Screen name='Home'
      options={{tabBarIcon:({color,size}) =><FontAwesome name="home" size={size} color={color} />}} 
    />
    <Tabs.Screen name='Reminder'
    options={{tabBarIcon:({color,size}) => <FontAwesome name="bell-o" size={size} color={color} />}} />
    <Tabs.Screen name='Profile'
     options={{tabBarIcon:({color,size}) => <FontAwesome name="user-circle" size={size} color={color} /> }}
    />
   </Tabs>
  )
}