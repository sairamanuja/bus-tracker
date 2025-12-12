import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppInput from "../../components/ui/AppInput";
import AppButton from "../../components/ui/AppButton";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { authStore } from "../../store/auth.store";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, loading, error } = authStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    await login(email, password);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bus Tracking</Text>
      <AppInput label="Email" autoCapitalize="none" value={email} onChangeText={setEmail} />
      <AppInput
        label="Password"
        secureTextEntry
        autoCapitalize="none"
        value={password}
        onChangeText={setPassword}
      />
      {error && <Text style={styles.error}>{error}</Text>}
      <AppButton title="Login" onPress={handleLogin} loading={loading} />
      <TouchableOpacity onPress={() => navigation.navigate("Register")} style={styles.link}>
        <Text style={styles.linkText}>Create account</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 24 },
  link: { marginTop: 16, alignItems: "center" },
  linkText: { color: "#2563eb", fontWeight: "600" },
  error: { color: "red", marginBottom: 8 }
});

export default LoginScreen;

