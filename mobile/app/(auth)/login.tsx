import { StyleSheet, Text, View , Image, TextInput, TouchableOpacity, ActivityIndicator} from 'react-native'
import React, { useState } from 'react'
import { Label } from '@react-navigation/elements'
import {Ionicons} from "@expo/vector-icons"
import { Link, useRouter } from 'expo-router'
import axios from 'axios'
import asyncStorage from "@react-native-async-storage/async-storage"

const login = () => {
  const[isloading, setisloading] = useState(false)
 
  const[email, setemail] = useState("")
  const[password, setpassword] = useState("")

  const router = useRouter()
  const onPress = async()=>{
    try{
      const {data} = await axios.post("http://192.168.100.9:7000/api/auth/login",{email, password})
      

      await asyncStorage.setItem('user', JSON.stringify(data.user))
      await asyncStorage.setItem("token", data.token)


      router.replace("/(apps)/dashboard")

     

    }catch(err){
      console.log('====================================');
      console.log(err);
      console.log('====================================');
    }
  }
  return (
    <View className="bg-[#E7E2F1] w-full h-screen">
      <View>
       <Image 
       source={require("../../assets/images/i.png")} 
       style={{width:400, height:400}}
       />
      </View>

      <View className='bg-gray-50 mx-6 p-3 py-7 items-start rounded-[15px]'>
          <Label style={{marginTop: 9, color: "#1f2937", fontSize: 16 }}>Email</Label>
            <Ionicons name='mail-outline' size={24} style={{position: "absolute", paddingTop: 63, paddingLeft: 28}}  />
          <TextInput 
          placeholder='example@gmail.com'
          placeholderTextColor={"black"}
          keyboardType='email-address'
          autoComplete='email'
          value={email}
          onChangeText={setemail}
          className='border border-gray-300 h-[40px] rounded-2xl w-[100%]   mt-1'
            style={{paddingLeft: 45}}
          />


         
          
          <Label style={{marginTop: 9, color: "#1f2937", fontSize: 16 }}>
           Password
        </Label>
          <Ionicons name='lock-closed-outline' size={24}
          style={{position: "absolute", paddingTop: 132, paddingLeft: 28}}
          />
        <TextInput 
        placeholder='Password'
        placeholderTextColor={"black"}
        autoComplete='password'
          className='border border-gray-300 h-[40px] rounded-2xl w-[100%]  mt-1'
          value={password}
          onChangeText={setpassword}
          style={{paddingLeft: 45}}
    
        />
        <TouchableOpacity className='bg-green-500 p-3 w-[100%] mt-5 rounded-2xl' onPress={onPress}>
          {isloading?   <ActivityIndicator/>:<Text className='text-center capitalize font-bold color-white text-[16px]'>
            login
          </Text>}
        </TouchableOpacity>
      

        <Text className='pl-3 text-gray-500 mt-3'>Don't have an account? <Link href={"/(auth)/signup"}>SIGNUP</Link></Text>
          
      </View>

    </View>
  )
}

export default login

const styles = StyleSheet.create({})