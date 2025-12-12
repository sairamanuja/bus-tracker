import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as Location from "expo-location";
import AppButton from "../../components/ui/AppButton";
import { driverStore } from "../../store/driver.store";
import { DriverStackParamList } from "../../navigation/DriverNavigator";
import { useLocationUpdates } from "../../hooks/useLocationUpdates";
import { formatRelativeTime, requestLocationPermission } from "../../utils/location";

type Props = NativeStackScreenProps<DriverStackParamList, "TripStarted">;

const TripStartedScreen: React.FC<Props> = ({ navigation }) => {
  const { currentTrip, lastLocationSentAt, sendLocation, endTrip } = driverStore();
  const [sending, setSending] = useState(false);
  useLocationUpdates();

  useEffect(() => {
    if (!currentTrip) {
      navigation.replace("DriverHome");
    }
  }, [currentTrip, navigation]);

  const sendNow = async () => {
    if (!currentTrip) return;
    try {
      setSending(true);
      await requestLocationPermission();
      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced
      });
      const timestamp = new Date(loc.timestamp).toISOString();
      await sendLocation({
        tripId: currentTrip.id,
        lat: loc.coords.latitude,
        lon: loc.coords.longitude,
        speed: loc.coords.speed ?? 0,
        timestamp
      });
    } catch (err) {
      Alert.alert("Location error", "Unable to send location");
    } finally {
      setSending(false);
    }
  };

  if (!currentTrip) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{currentTrip.title}</Text>
      <Text style={styles.subtitle}>Bus {currentTrip.busNumber}</Text>
      <Text style={styles.subtitle}>Trip started at {new Date(currentTrip.startTime).toLocaleString()}</Text>
      <Text style={styles.info}>Last location sent: {formatRelativeTime(lastLocationSentAt)}</Text>
      <AppButton title="Send location now" onPress={sendNow} loading={sending} style={styles.button} />
      <AppButton title="Scan ticket" onPress={() => navigation.navigate("ScanTicket")} style={styles.button} />
      <AppButton title="End trip" onPress={endTrip} style={styles.danger} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#6b7280", marginTop: 4 },
  info: { marginTop: 16, fontWeight: "600" },
  button: { marginTop: 12 },
  danger: { marginTop: 12, backgroundColor: "#ef4444" }
});

export default TripStartedScreen;

