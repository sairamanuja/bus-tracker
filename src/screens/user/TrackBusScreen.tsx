import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import TripMap from "../../components/map/TripMap";
import { tripsStore } from "../../store/trips.store";
import { useSocket } from "../../hooks/useSocket";
import { LocationUpdate } from "../../types/models";
import { formatRelativeTime } from "../../utils/location";

const TrackBusScreen: React.FC = () => {
  const { selectedTrip } = tripsStore();
  const [location, setLocation] = useState<LocationUpdate | undefined>(undefined);

  const handleLocation = useCallback((update: LocationUpdate) => {
    setLocation(update);
  }, []);

  useSocket({
    tripId: selectedTrip?.id,
    onLocation: handleLocation
  });

  useEffect(() => {
    setLocation(undefined);
  }, [selectedTrip?.id]);

  if (!selectedTrip) {
    return (
      <View style={styles.center}>
        <Text>Select a trip from Trips to start tracking.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{selectedTrip.title}</Text>
      <Text style={styles.subtitle}>Bus {selectedTrip.busNumber}</Text>
      <TripMap stops={selectedTrip.stops} busLocation={location} />
      <Text style={styles.updated}>Last updated: {formatRelativeTime(location?.timestamp)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 4 },
  subtitle: { color: "#6b7280", marginBottom: 12 },
  updated: { marginTop: 12, color: "#374151" }
});

export default TrackBusScreen;

