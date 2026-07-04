import { View, Text ,Image, TouchableOpacity} from 'react-native'
import React, { useEffect, useState } from 'react'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Ionicons } from '@expo/vector-icons'

const profile = () => {
      const [user,setuser] = useState(null)
  const [token,settoken] = useState(null)
const router = useRouter()
  useEffect(()=>{
     const getUser = async()=>{
      const userdata = await AsyncStorage.getItem("user")
       
      const furfure = await JSON.parse(userdata)
      setuser(furfure)

     }

     getUser()
  },[])

  const Logout = async()=>{
    await AsyncStorage.multiRemove(["user", "token"])
     router.replace("/(auth)/login")
    
  }
 
  return (
   <View>
         <View className='bg-white w-full flex-2 flex-row items-center justify-start m-5'>
               <Image source={require("../../assets/images/download.webp")}
              className='w-[90] h-[90]'
               />
               <View>
                   <Text
                   className='text-[25px] capitalize font-bold'
                   >{user?.username}
                   </Text>
                  <Text>{user?.email}</Text>
                 
               </View>
   
           </View>

           <TouchableOpacity 
           className='bg-green-400 mx-5 p-4 flex-2 flex-row gap-3 justify-center items-center'
           onPress={Logout}
           >
            <Ionicons name='exit-outline' color={"white"} size={24}/>
            <Text className='text-white font-bold capitalize'>
              logout
            </Text>
           </TouchableOpacity>
       </View>
  )
}

export default profile