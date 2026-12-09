import {
  StyleSheet,
  Pressable,
  Text,
  View,
  ActivityIndicator,
} from "react-native";
import React from "react";
import * as Camera from "expo-camera";

export default function Scan() {
  const [permission, requestPermission] = Camera.useCameraPermissions();

  return (
    <View style={styles.container}>
      {!permission ? (
        <ActivityIndicator size="large" color="#4F46E5" />
      ) : permission.granted ? (
        <View style={styles.grantedBadge}>
          <Text style={styles.grantedText}>✓ Camera access granted</Text>
        </View>
      ) : (
        <Pressable
          onPress={requestPermission}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Grant Camera Permission</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  button: {
    backgroundColor: "#4F46E5",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 14,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: "#4338CA",
    transform: [{ scale: 0.97 }],
    shadowOpacity: 0.2,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  grantedBadge: {
    backgroundColor: "#065F46",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  grantedText: {
    color: "#D1FAE5",
    fontSize: 15,
    fontWeight: "600",
  },
});
