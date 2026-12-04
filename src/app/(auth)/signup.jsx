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
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [conformPassword, setconformPassword] = useState("");

  const handelForm = async () => {
    if (name == "" || email == "" || password == "" || conformPassword == "") {
      Alert.alert("All fildes are require ");
      return;
    }
    if (password.length < 6) {
      Alert.alert("password at least 6 letter");
      return;
    }
    if (password !== conformPassword) {
      Alert.alert("password and conforme password mush be same ");
      return;
    }
    try {
      await AsyncStorage.setItem(
        "user",
        JSON.stringify({
          name: name,
          email: email,
          password: password,
        })
      );

      console.log("sign up complete almost");
      setEmail("");
      setName("");
      setPassword("");
      setconformPassword("");
      router.replace("/login");
      console.log("sign up complete");
    } catch (error) {
      Alert.alert(error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>Sign up to get started</Text>

        <Text style={styles.label}>Enter Your Name :</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          placeholderTextColor="#9AA0B4"
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Enter Your Email :</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          placeholderTextColor="#9AA0B4"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"

        />

        <Text style={styles.label}>Password :</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          placeholderTextColor="#9AA0B4"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={styles.label}>Confirm Password :</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          placeholderTextColor="#9AA0B4"
          value={conformPassword}
          onChangeText={setconformPassword}
          secureTextEntry
        />

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handelForm}
        >
          <Text style={styles.buttonText}>SignUp Now</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 28,
    shadowColor: "#1A1A2E",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1A1A2E",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#8A90A6",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4A4A68",
    marginTop: 16,
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F8F9FD",
    borderWidth: 1,
    borderColor: "#DCE1EC",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#1A1A2E",
  },
  button: {
    backgroundColor: "#4C6EF5",
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
});