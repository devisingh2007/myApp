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
import { Redirect } from "expo-router";

export default function signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handelForm = async () => {
    const { savedEmail, savedpassword } = await AsyncStorage.getItem("user");

    if (email == "" || password == "") {
      Alert.alert("All fildes are require ");
      return;
    }
    if (password !== savedpassword && email == savedEmail) {
      Alert.alert("wrong email or password");
      return;
    }

    setEmail("");
    setPassword("");

    Redirect("/");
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
    </View>
  );
}

const styles = StyleSheet.create({});
