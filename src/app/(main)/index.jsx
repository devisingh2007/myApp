import { StyleSheet, Text, View, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();
  const [userdetail, setUserdetail] = useState(null);


  useEffect(() => {
    async function getdata() {
      const userData = await AsyncStorage.getItem("loggedInUser");
      if (!userData) {
        router.replace("/login");
        return;
      }
      setUserdetail(JSON.parse(userData));
    }

    getdata();
  }, []);

  if(!userdetail) return null;
  
  const handleLogout = async () => {
    await AsyncStorage.removeItem("loggedInUser");
    router.replace("/login");
  };
  return (
    <View>
      <Text> welcome {userdetail.name} </Text>
      <Text> with your Email:{userdetail.email} </Text>
      <Pressable onPress={handleLogout}>
        <Text>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({});
