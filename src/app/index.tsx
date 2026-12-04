import { StyleSheet, Text, View ,Pressable} from 'react-native'
import React from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { router } from 'expo-router';

export default async function index() {
 const userdetail=await AsyncStorage.getItem("user");
  

  return (
   <View>
    <Text> welcome {userdetail.name} </Text>
    <Text> with your Email:{userdetail.email} </Text>
<Pressable onPress={router.replace("")}>
  <Text>Log out</Text>
</Pressable>
    
   </View>
  )
}

const styles = StyleSheet.create({})