import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
} from "react-native";
import React, { useState ,useEffect} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

    useEffect(() => {
      async function getdata() {
      const storedUser = await AsyncStorage.getItem("loggedInUser");
      console.log(storedUser);
      if (storedUser) {
        router.replace("/");
        return;
      }

    
    }
getdata();
    },[router]);


  const handelForm = async () => {
    const userData = await AsyncStorage.getItem("user");
    if (email === "" || password === "") {
      Alert.alert("All fildes are require ");
      return;
    }
    if (!userData) {
      Alert.alert("No account found. Please sign up first.");
      return;
    }
    if (password.length < 6) {
      Alert.alert("password at least 6 letter");
      return;
    }
    const user = JSON.parse(userData);
    if (email !== user.email || password !== user.password) {
      Alert.alert("wrong email or password");
      return;
    }

    setEmail("");
    setPassword("");
    await AsyncStorage.setItem(
      "loggedInUser",
      JSON.stringify({ name: user.name, email: user.email })
    );

    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Enter Your Email :</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          placeholderTextColor="#9ca3af"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <Text style={styles.label}>Password :</Text>
        <TextInput
          style={styles.input}
          placeholder="Type here..."
          placeholderTextColor="#9ca3af"
          value={password}
          onChangeText={setPassword}
          keyboardType="visible-password"
        />
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.loginButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={handelForm}
      >
        <Text style={styles.loginText}>Login</Text>
      </Pressable>
      <Pressable
        style={({ pressed }) => [
          styles.signupButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={() => router.replace("/signup")}
      >
        <Text style={styles.signupText}>signUp</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: "#111827",
    backgroundColor: "#f9fafb",
  },
  loginButton: {
    marginTop: 28,
    backgroundColor: "#4f46e5",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  loginText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  signupButton: {
    marginTop: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  signupText: {
    color: "#4f46e5",
    fontSize: 15,
    fontWeight: "600",
  },
  buttonPressed: {
    opacity: 0.75,
  },
});