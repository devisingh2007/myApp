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
import { useRouter } from "expo-router";

export default function signup() {
  const router=useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setconformPassword] = useState("");
  const handelForm = async () => {
    if (name == "" || email == "" || password == "" || conformPassword == "") {
      Alert.alert("All fildes are require ");
      return;
    }
    if (password.length() < 6) {
      Alert.alert("password at least 6 letter");
    }
    if (password !== conformPassword) {
      Alert.alert("password and conforme password mush be same ");
      return;
    }
    try {
      await AsyncStorage.setItem("user", {
        name:name,
        email: email,
        password: password,
      });

      setEmail("");
      setName("");
      setPassword("");
      setconformPassword("");
      router.replace("/login");
    } catch (error) {
      Alert.alert(error);
    }
  };
  return (
    <View>
      <View>
        <Text>Enter Your Name :</Text>
        <TextInput
          placeholder="Type here..."
          value={name}
          onChangeText={setName}
        />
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
        <Text>Confirm Password:</Text>
        <TextInput
          placeholder="Type here..."
          value={conformPassword}
          onChangeText={setconformPassword}
          keyboardType="visible-password"
        />
      </View>

      <Pressable onPress={handelForm}>
        <Text>SignUp Now</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({});
