import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import DriverHomeScreen from "../screens/driver/DriverHomeScreen";
import CreateTripScreen from "../screens/driver/CreateTripScreen";
import TripStartedScreen from "../screens/driver/TripStartedScreen";
import ScanTicketScreen from "../screens/driver/ScanTicketScreen";

export type DriverStackParamList = {
  DriverHome: undefined;
  CreateTrip: undefined;
  TripStarted: undefined;
  ScanTicket: undefined;
};

const Stack = createNativeStackNavigator<DriverStackParamList>();

const DriverNavigator = () => (
  <Stack.Navigator>
    <Stack.Screen name="DriverHome" component={DriverHomeScreen} options={{ title: "Driver" }} />
    <Stack.Screen name="CreateTrip" component={CreateTripScreen} options={{ title: "Create Trip" }} />
    <Stack.Screen name="TripStarted" component={TripStartedScreen} options={{ title: "Trip Started" }} />
    <Stack.Screen name="ScanTicket" component={ScanTicketScreen} options={{ title: "Scan Ticket" }} />
  </Stack.Navigator>
);

export default DriverNavigator;

