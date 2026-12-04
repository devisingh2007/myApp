import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {useRouter} from "expo-router";

export default function signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router=useRouter();

  const handelForm = async () => {
    const userData= await AsyncStorage.getItem("user");
    const { name,savedEmail, savedpassword } = JSON.parse(userData);
    if (email == "" || password == "") {
      Alert.alert("All fildes are require ");
      return;
    }
    if (password.length() < 6) {
      Alert.alert("password at least 6 letter");
    }
    if (password !== savedpassword && email == savedEmail) {
      Alert.alert("wrong email or password");
      return;
    }
    
    setEmail("");
    setPassword("");
    await AsyncStorage.setItem("loggedInUser",JSON.stringify({name:name,email:savedEmail}))

    router.replace("/")
  };
  return (
    <View>
      <View>
        <Text>Enter Your Email :</Text>
        <TextInput
          placeholder="Type here..."
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <Text>Password :</Text>
        <TextInput
          placeholder="Type here..."
          value={password}
          onChangeText={setPassword}
          keyboardType="visible-password"
        />
      </View>

      <Pressable onPress={handelForm}>
        <Text>Login</Text>
      </Pressable>
      <Pressable onPress={router.replace("/signup")}>
        <Text>signUp</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({});
