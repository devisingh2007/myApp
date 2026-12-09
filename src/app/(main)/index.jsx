import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Burnt from "burnt";
import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

const SECRET_DATA = {
  accountNumber: "1234 5678 9012",
  accountBalance: "₹ 45,678.90",
  registeredMobile: "+91 98765 43210",
  personalNotes: "Keep this data private. Do not share with anyone.",
};

export default function Index() {
  const router = useRouter();
  const [userdetail, setUserdetail] = useState(null);
  const [hardware, setHardware] = useState(null);
  const [authentication, setAuthentication] = useState(false);

  useEffect(() => {
    async function checkHardware() {
      const checked = await LocalAuthentication.hasHardwareAsync();
      setHardware(checked);
    }

    async function getdata() {
      const storedUser = await AsyncStorage.getItem("loggedInUser");
      

      const userData = JSON.parse(storedUser);
      
      setUserdetail(userData);
    }

    getdata();
    checkHardware();
  }, [router]);

  if (!userdetail) return null;
  const handleLogout = async () => {
    Alert.alert("Logout Confirmation", "Do you really want to log out?", [
      {
        text: "No",
        style: "cancel",
        onPress: () => {},
      },
      {
        text: "Yes",
        style: "destructive",
        onPress: async () => {
          try {
            await AsyncStorage.removeItem("loggedInUser");
            router.replace("/login");
          } catch (error) {
            console.log("Logout error:", error);
          }
        },
      },
    ]);
  };

  const UnlockData = async () => {
    if (hardware) {
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (!enrolled) {
        Burnt.toast({
          title: "Biometric not set up",
          message: "First please set up your biometric.",
          preset: "error",
        });
        return;
      }

      const auth = await LocalAuthentication.authenticateAsync({
        promptMessage: "Authenticate to open Private data",
      });

      if (auth.success) {
        setAuthentication(true);
        return;
      } else {
        Burnt.toast({
          title: "Authentication failed",
          message: "Try again!",
          preset: "error",
        });
      }
    }
  };

  const LockData = () => {
    setAuthentication(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.welcome}>welcome {userdetail.name}</Text>
        <Text style={styles.email}>with your Email: {userdetail.email}</Text>

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.button,
            styles.logoutButton,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>

        {!authentication && (
          <Pressable
            onPress={UnlockData}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Unlock My Data</Text>
          </Pressable>
        )}

        {authentication && (
          <View style={styles.unlockedBox}>
            <Text style={styles.unlockedText}>ho gya complete</Text>

            <View style={styles.secretList}>
              <View style={styles.secretRow}>
                <Text style={styles.secretLabel}>Account Number</Text>
                <Text style={styles.secretValue}>
                  {SECRET_DATA.accountNumber}
                </Text>
              </View>

              <View style={styles.secretRow}>
                <Text style={styles.secretLabel}>Account Balance</Text>
                <Text style={styles.secretValue}>
                  {SECRET_DATA.accountBalance}
                </Text>
              </View>

              <View style={styles.secretRow}>
                <Text style={styles.secretLabel}>Registered Mobile Number</Text>
                <Text style={styles.secretValue}>
                  {SECRET_DATA.registeredMobile}
                </Text>
              </View>

              <View style={styles.secretRow}>
                <Text style={styles.secretLabel}>Personal Notes</Text>
                <Text style={styles.secretValue}>
                  {SECRET_DATA.personalNotes}
                </Text>
              </View>
            </View>
          </View>
        )}

        {authentication && (
          <Pressable
            onPress={LockData}
            style={({ pressed }) => [
              styles.Lockbutton,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Lock My Data</Text>
          </Pressable>
        )}
      </View>

      <View>
        <Pressable onPress={() => router.replace("/Scan")}>
          <Text> QR Scanner</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6fb",
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 5,
  },
  welcome: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a2e",
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  email: {
    fontSize: 15,
    color: "#6b7280",
    marginBottom: 28,
  },
  button: {
    backgroundColor: "#4f46e5",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  Lockbutton: {
    backgroundColor: "#ff0000",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  logoutButton: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  logoutText: {
    color: "#ef4444",
    fontSize: 16,
    fontWeight: "600",
  },
  unlockedBox: {
    marginTop: 16,
    backgroundColor: "#ecfdf5",
    borderWidth: 1,
    borderColor: "#a7f3d0",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  unlockedText: {
    color: "#059669",
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 12,
    textAlign: "center",
  },
  secretList: {
    gap: 10,
  },
  secretRow: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#d1fae5",
  },
  secretLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
    marginBottom: 2,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  secretValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#065f46",
  },
});
