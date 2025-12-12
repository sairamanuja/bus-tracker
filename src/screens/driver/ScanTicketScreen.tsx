import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { CameraView, Camera } from "expo-camera";
import { driverApi } from "../../api/driver.api";

const ScanTicketScreen: React.FC = () => {
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    requestPermission();
  }, [requestPermission]);

  const handleScan = async ({ data }: { data?: string }) => {
    if (!data || scanned) return;
    setScanned(true);
    try {
      await driverApi.verifyTicket(data);
      Alert.alert("Ticket verified", "Passenger is valid");
    } catch (err) {
      Alert.alert("Invalid ticket", "Could not verify ticket");
    } finally {
      setTimeout(() => setScanned(false), 1500);
    }
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text>Camera permission required.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan passenger QR</Text>
      <CameraView style={styles.camera} facing="back" barcodeScannerSettings={{ barcodeTypes: ["qr"] }} onBarcodeScanned={handleScan} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  camera: { flex: 1, borderRadius: 12, overflow: "hidden" }
});

export default ScanTicketScreen;

