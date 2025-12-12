import React, { useEffect } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppButton from "../../components/ui/AppButton";
import Loading from "../../components/ui/Loading";
import { tripsStore } from "../../store/trips.store";
import { UserStackParamList } from "../../navigation/UserNavigator";

type Props = NativeStackScreenProps<UserStackParamList, "TripDetails">;

const TripDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { tripId } = route.params;
  const { selectedTrip, fetchTripDetails, loading } = tripsStore();

  useEffect(() => {
    fetchTripDetails(tripId);
  }, [tripId, fetchTripDetails]);

  if (loading || !selectedTrip) return <Loading />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{selectedTrip.title}</Text>
      <Text style={styles.subtitle}>Bus {selectedTrip.busNumber}</Text>
      <Text style={styles.subtitle}>Starts at: {new Date(selectedTrip.startTime).toLocaleString()}</Text>
      <Text style={styles.sectionTitle}>Stops</Text>
      <FlatList
        data={selectedTrip.stops}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={styles.stopRow}>
            <Text style={styles.stopIndex}>{index + 1}</Text>
            <View>
              <Text style={styles.stopName}>{item.name}</Text>
              {item.etaMinutes !== undefined && <Text style={styles.stopEta}>ETA: {item.etaMinutes} mins</Text>}
            </View>
          </View>
        )}
      />
      <AppButton title="Book Ticket" onPress={() => navigation.navigate("BookTicket", { tripId })} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#6b7280", marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginTop: 16, marginBottom: 8 },
  stopRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  stopIndex: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#e5e7eb",
    textAlign: "center",
    lineHeight: 28,
    marginRight: 12
  },
  stopName: { fontWeight: "600" },
  stopEta: { color: "#6b7280" }
});

export default TripDetailsScreen;

