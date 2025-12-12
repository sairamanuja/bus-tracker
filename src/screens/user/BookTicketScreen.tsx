import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import AppButton from "../../components/ui/AppButton";
import Loading from "../../components/ui/Loading";
import { tripsStore } from "../../store/trips.store";
import { UserStackParamList } from "../../navigation/UserNavigator";

type Props = NativeStackScreenProps<UserStackParamList, "BookTicket">;

const BookTicketScreen: React.FC<Props> = ({ route, navigation }) => {
  const { tripId } = route.params;
  const { bookTicket, ticket, loading } = tripsStore();
  const [message, setMessage] = useState<string | undefined>(undefined);

  const handleBook = async () => {
    await bookTicket(tripId);
    setMessage("Ticket booked!");
    navigation.navigate("Tabs");
  };

  if (loading && !ticket) return <Loading />;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book Ticket</Text>
      <AppButton title="Confirm Booking" onPress={handleBook} loading={loading} />
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 16 },
  message: { color: "#10b981", marginTop: 12 }
});

export default BookTicketScreen;

