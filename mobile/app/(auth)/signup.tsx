import { StyleSheet, Text, View ,Image, TextInput, TouchableOpacity, ActivityIndicator,} from 'react-native'
import React, { useState } from 'react'
import { Label } from '@react-navigation/elements'
import { Ionicons } from '@expo/vector-icons'
import { Link, useRouter } from 'expo-router'
import axios from "axios"

const signup = () => {
   const[isloading, setisloading] = useState(false)
   const[username, setusername] = useState("")
   const[email, setemail] = useState("")
   const[password, setpassword] = useState("")

   const router = useRouter()
   const onPress = async()=>{
    try{
    const {data} = await axios.post("http://192.168.100.9:7000/api/auth/register", {username, email, password})
     
    console.log(data)

    router.replace("/(auth)/login")

    }catch(err){
      console.log('====================================');
      console.log(err);
      console.log('====================================');
    }
   }
  return (
     <View className="bg-[#E7E2F1] w-full h-screen">
     

      <View className='bg-gray-50 mx-6 p-3 py-7 items-start rounded-[15px] ' style={{marginTop:"180"}}>
         <View>
       <Image 
       source={require("../../assets/images/i.png")} 
       style={{width:400, height:200,}}
       />
      </View>
      <Label style={{marginTop:"9", color:"#1f2937", fontSize:"16" }}>Username</Label>
            <Ionicons name='person-outline' size={24} style={{position:"absolute", paddingTop:"263", paddingLeft:"28"}}  />
          <TextInput 
          placeholder='username'
          placeholderTextColor={"black"}
          keyboardType='email-address'
          autoComplete='email'
          value={username}
          onChangeText={setusername}
          
          className='border border-gray-300 h-[40px] rounded-2xl w-[100%]   mt-1'
            style={{paddingLeft:"45"}}
          />

          <Label style={{marginTop:"9", color:"#1f2937", fontSize:"16" }}>Email</Label>
            <Ionicons name='mail-outline' size={24} style={{position:"absolute", paddingTop:"333", paddingLeft:"28"}}  />
          <TextInput 
          placeholder='example@gmail.com'
          placeholderTextColor={"black"}
          keyboardType='email-address'
          autoComplete='email'
             value={email}
          onChangeText={setemail}
          className='border border-gray-300 h-[40px] rounded-2xl w-[100%]   mt-1'
            style={{paddingLeft:"45"}}
          />


         
          
        <Label style={{marginTop:"9", color:"#1f2937", fontSize:"16" }}>
           Password
        </Label>
        <Ionicons name='lock-closed-outline' size={24}
        style={{position:"absolute", paddingTop:"401", paddingLeft:"28"}}
        />
        <TextInput 
        placeholder='Password'
        placeholderTextColor={"black"}
        autoComplete='password'
           value={password}
          onChangeText={setpassword}
          className='border border-gray-300 h-[40px] rounded-2xl w-[100%]  mt-1'
          style={{paddingLeft:"45"}}
    
        />
        <TouchableOpacity className='bg-green-500 p-3 w-[100%] mt-5 rounded-2xl' onPress={onPress}>
          {isloading?   <ActivityIndicator/>:<Text className='text-center capitalize font-bold color-white text-[16px]'>
            signup
          </Text>}
        </TouchableOpacity>
      

        <Text className='pl-3 text-gray-500 mt-3'>Already have an account? <Link href={"/(auth)/login"}>LOGIN</Link></Text>
          
      </View>

    </View>
  )
}

export default signup

const styles = StyleSheet.create({})