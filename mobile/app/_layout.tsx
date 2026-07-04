import SafeBox from "@/components/SafeBox";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  const[koow,setkoow] = useState(false)
  const[labo,setlabo] = useState(false)

  const router = useRouter()

  useEffect(()=>{
    setkoow(true)
  },[koow])

  useEffect(()=>{
   if(!koow) return;

    if(koow){
         router.replace("/(auth)/login")

    }
  },[koow])
  return(
    <SafeAreaProvider>
      <SafeBox>
          <Stack screenOptions={{headerShown:false}}>
          <Stack.Screen  name="(auth)"/>
          <Stack.Screen  name="index"/>
      
       </Stack>
       <StatusBar style="dark"/>
      </SafeBox>
    </SafeAreaProvider>
   
  )
  ;
}
