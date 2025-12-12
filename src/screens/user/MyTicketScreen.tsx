import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import QRCode from "react-native-qrcode-svg";
import { tripsStore } from "../../store/trips.store";
import Loading from "../../components/ui/Loading";

const MyTicketScreen: React.FC = () => {
  const { ticket, selectedTrip, loadTicket, loading } = tripsStore();

  useEffect(() => {
    if (selectedTrip?.id) {
      loadTicket(selectedTrip.id);
    }
  }, [selectedTrip?.id, loadTicket]);

  if (loading) return <Loading />;

  if (!ticket) {
    return (
      <View style={styles.center}>
        <Text>No ticket found. Book one from trip details.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Ticket</Text>
      <Text>Trip ID: {ticket.tripId}</Text>
      <View style={styles.qrBox}>
        <QRCode value={ticket.qrToken} size={200} />
      </View>
      <Text style={styles.subtitle}>Show this QR to the driver</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: "center" },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  subtitle: { marginTop: 12, color: "#6b7280" },
  qrBox: {
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
    elevation: 2,
    marginTop: 12
  }
});

export default MyTicketScreen;

