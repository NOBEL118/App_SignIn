import React from "react";

import {
  SafeAreaView,
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Signin() {
  return (
    <SafeAreaView style={styles.container}>
      
      {/* Logo */}
      <Image
        source={{
          uri: "https://plus.unsplash.com/premium_vector-1683141187390-55b868cd72b2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        }}
        style={styles.logo}
      />

      {/* Heading */}
      <Text style={styles.signinText}>Sign In</Text>

      <Text style={styles.subText}>
        ReplyAI - tool for X replies & posts
      </Text>

      {/* Email */}
      <Text style={styles.label}>Email</Text>

      <TextInput
        placeholder="Enter your email"
        placeholderTextColor="#777"
        style={styles.input}
      />

      {/* Password */}
      <Text style={styles.label}>Password</Text>

      <TextInput
        placeholder="Enter your password"
        placeholderTextColor="#777"
        secureTextEntry
        style={styles.input}
      />

      {/* Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>

      {/* Footer */}
      <Text style={styles.footer}>
        Don’t have an account?{" "}
        <Text style={styles.greenText}>Sign Up</Text>
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  logo: {
    width: 120,
    height: 120,
    borderRadius: 30,
    alignSelf: "center",
    marginBottom: 20,
  },

  signinText: {
    fontSize: 42,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },

  subText: {
    fontSize: 15,
    color: "#999",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 35,
  },

  label: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 10,
    marginLeft: 4,
  },

  input: {
    width: "100%",
    height: 58,

    backgroundColor: "#1E1E1E",

    borderRadius: 16,

    paddingHorizontal: 18,

    fontSize: 16,

    color: "#fff",

    marginBottom: 22,

    borderWidth: 1,
    borderColor: "#2E2E2E",
  },

  button: {
    width: "100%",
    height: 58,

    backgroundColor: "#8BD80B",

    borderRadius: 16,

    justifyContent: "center",
    alignItems: "center",

    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  footer: {
    color: "#999",
    textAlign: "center",
    marginTop: 30,
    fontSize: 15,
  },

  greenText: {
    color: "#8BD80B",
    fontWeight: "600",
  },
});