import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppButton from "../../components/ui/AppButton";
import { driverStore } from "../../store/driver.store";
import { DriverStackParamList } from "../../navigation/DriverNavigator";

type Props = NativeStackScreenProps<DriverStackParamList, "DriverHome">;

const DriverHomeScreen: React.FC<Props> = ({ navigation }) => {
  const { currentTrip, lastLocationSentAt } = driverStore();

  return (
    <View style={styles.container}>
      {currentTrip ? (
        <>
          <Text style={styles.title}>Active Trip</Text>
          <Text style={styles.subtitle}>{currentTrip.title}</Text>
          <Text style={styles.subtitle}>Bus {currentTrip.busNumber}</Text>
          <Text style={styles.subtitle}>Last location sent: {lastLocationSentAt || "N/A"}</Text>
          <AppButton title="Go to Trip" onPress={() => navigation.navigate("TripStarted")} style={styles.button} />
        </>
      ) : (
        <>
          <Text style={styles.title}>No active trip</Text>
          <AppButton title="Create Trip" onPress={() => navigation.navigate("CreateTrip")} />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  subtitle: { color: "#6b7280", marginBottom: 4 },
  button: { marginTop: 12 }
});

export default DriverHomeScreen;

