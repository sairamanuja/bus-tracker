import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppInput from "../../components/ui/AppInput";
import Loading from "../../components/ui/Loading";
import { tripsStore } from "../../store/trips.store";
import { UserStackParamList } from "../../navigation/UserNavigator";

type Props = NativeStackScreenProps<UserStackParamList, "Tabs">;

const TripsListScreen: React.FC<Props> = ({ navigation }) => {
  const { trips, fetchTrips, loading } = tripsStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  const handleSearch = () => fetchTrips(query);

  if (loading && trips.length === 0) return <Loading />;

  return (
    <View style={styles.container}>
      <AppInput label="Search by bus number" value={query} onChangeText={setQuery} onSubmitEditing={handleSearch} />
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("TripDetails", { tripId: item.id })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>Bus {item.busNumber}</Text>
            <Text style={styles.subtitle}>Status: {item.status}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text>No trips found.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb"
  },
  title: { fontSize: 16, fontWeight: "700" },
  subtitle: { color: "#6b7280", marginTop: 4 }
});

export default TripsListScreen;

