import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppInput from "../../components/ui/AppInput";
import AppButton from "../../components/ui/AppButton";
import { RootStackParamList } from "../../navigation/RootNavigator";
import { authStore } from "../../store/auth.store";
import { Role } from "../../types/models";

type Props = NativeStackScreenProps<RootStackParamList, "Register">;

const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { register, loading, error } = authStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("USER");

  const handleRegister = async () => {
    await register(name, email, password, role);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <AppInput label="Name" value={name} onChangeText={setName} />
      <AppInput label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
      <AppInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
      />
      <View style={styles.roleRow}>
        {(["USER", "DRIVER"] as Role[]).map((r) => (
          <TouchableOpacity
            key={r}
            onPress={() => setRole(r)}
            style={[styles.roleChip, role === r && styles.roleChipActive]}
          >
            <Text style={[styles.roleText, role === r && styles.roleTextActive]}>{r}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
      <AppButton title="Register" onPress={handleRegister} loading={loading} />
      <TouchableOpacity onPress={() => navigation.navigate("Login")} style={styles.link}>
        <Text style={styles.linkText}>Back to login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 24 },
  roleRow: { flexDirection: "row", marginBottom: 16, gap: 8 },
  roleChip: { paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderRadius: 8, borderColor: "#d1d5db" },
  roleChipActive: { backgroundColor: "#2563eb", borderColor: "#2563eb" },
  roleText: { color: "#111827" },
  roleTextActive: { color: "#fff", fontWeight: "700" },
  link: { marginTop: 16, alignItems: "center" },
  linkText: { color: "#2563eb", fontWeight: "600" },
  error: { color: "red", marginBottom: 8 }
});

export default RegisterScreen;

