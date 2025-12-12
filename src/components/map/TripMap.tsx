import React from "react";
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from "react-native-maps";
import { StyleSheet, View } from "react-native";
import { LocationUpdate, Stop } from "../../types/models";

interface Props {
  stops: Stop[];
  busLocation?: LocationUpdate;
}

const TripMap: React.FC<Props> = ({ stops, busLocation }) => {
  const initialRegion = {
    latitude: stops[0]?.lat || 37.78825,
    longitude: stops[0]?.lon || -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421
  };

  return (
    <View style={styles.container}>
      <MapView style={StyleSheet.absoluteFill} provider={PROVIDER_GOOGLE} initialRegion={initialRegion}>
        {stops.map((stop) => (
          <Marker key={stop.id} coordinate={{ latitude: stop.lat, longitude: stop.lon }} title={stop.name} />
        ))}
        {busLocation && (
          <Marker
            coordinate={{ latitude: busLocation.lat, longitude: busLocation.lon }}
            pinColor="#2563eb"
            title="Bus"
            description={`Updated ${new Date(busLocation.timestamp).toLocaleTimeString()}`}
          />
        )}
        {stops.length > 1 && (
          <Polyline
            coordinates={stops.map((s) => ({ latitude: s.lat, longitude: s.lon }))}
            strokeColor="#10b981"
            strokeWidth={3}
          />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { height: 300, borderRadius: 12, overflow: "hidden" }
});

export default TripMap;

