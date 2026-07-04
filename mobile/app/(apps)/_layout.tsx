import { Stack, Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
export default function RootLayout() {
  return(
    <Tabs screenOptions={{headerShown:false}}>
        <Tabs.Screen name="dashboard" options={{title:"home",
             tabBarIcon:(({color,size})=>{
                return <Ionicons name="home-sharp" color={color} size={size}/>
             })
        }}/>
        <Tabs.Screen name="addbook" options={{title:"addbook" 
        ,tabBarIcon:(({color,size})=>{
            return <Ionicons name="add-circle-outline" color={color} size={size}/>
        })
            ,}} />
        <Tabs.Screen name="profile" options={{title:"profile",
            tabBarIcon:(({color,size})=>{
                return<Ionicons name="person-outline" size={size} color={color}/>
            })
        }}/>
    </Tabs>
  )
}
