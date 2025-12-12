import React, { useState } from "react";
import { View, Text, StyleSheet, Alert } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppInput from "../../components/ui/AppInput";
import AppButton from "../../components/ui/AppButton";
import { driverStore } from "../../store/driver.store";
import { DriverStackParamList } from "../../navigation/DriverNavigator";
import { Stop } from "../../types/models";

type Props = NativeStackScreenProps<DriverStackParamList, "CreateTrip">;

const parseStops = (value: string): Stop[] => {
  // Expect lines: Name,lat,lon
  return value
    .split("\n")
    .map((line, idx) => line.trim())
    .filter(Boolean)
    .map((line, idx) => {
      const [name, latStr, lonStr] = line.split(",").map((t) => t.trim());
      return {
        id: `${idx}`,
        name,
        lat: Number(latStr),
        lon: Number(lonStr)
      };
    });
};

const CreateTripScreen: React.FC<Props> = ({ navigation }) => {
  const { createTrip, loading } = driverStore();
  const [title, setTitle] = useState("");
  const [bus, setBus] = useState("");
  const [start, setStart] = useState(new Date().toISOString());
  const [stopsText, setStopsText] = useState("Main Stop,37.78,-122.43\nSecond Stop,37.79,-122.44");

  const handleCreate = async () => {
    try {
      const stops = parseStops(stopsText);
      await createTrip({
        title,
        busNumber: bus,
        startTime: start,
        stops
      });
      navigation.navigate("TripStarted");
    } catch (err) {
      Alert.alert("Invalid stops", "Use format: Name,lat,lon per line");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Trip</Text>
      <AppInput label="Trip title" value={title} onChangeText={setTitle} />
      <AppInput label="Bus number" value={bus} onChangeText={setBus} />
      <AppInput label="Start time (ISO)" value={start} onChangeText={setStart} />
      <AppInput
        label="Stops (Name,lat,lon per line)"
        value={stopsText}
        onChangeText={setStopsText}
        multiline
        numberOfLines={4}
        style={{ height: 120, textAlignVertical: "top" }}
      />
      <AppButton title="Create & Start" onPress={handleCreate} loading={loading} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 }
});

export default CreateTripScreen;

