import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import TripsListScreen from "../screens/user/TripsListScreen";
import TripDetailsScreen from "../screens/user/TripDetailsScreen";
import TrackBusScreen from "../screens/user/TrackBusScreen";
import BookTicketScreen from "../screens/user/BookTicketScreen";
import MyTicketScreen from "../screens/user/MyTicketScreen";

export type UserTabParamList = {
  Trips: undefined;
  Track: undefined;
  Ticket: undefined;
};

const Tab = createBottomTabNavigator<UserTabParamList>();

const TripsTab = () => (
  <Tab.Navigator>
    <Tab.Screen name="Trips" component={TripsListScreen} options={{ title: "Trips" }} />
    <Tab.Screen name="Track" component={TrackBusScreen} options={{ title: "Track Bus" }} />
    <Tab.Screen name="Ticket" component={MyTicketScreen} options={{ title: "My Ticket" }} />
  </Tab.Navigator>
);

export type UserStackParamList = {
  Tabs: undefined;
  TripDetails: { tripId: string };
  BookTicket: { tripId: string };
};

const Stack = createNativeStackNavigator<UserStackParamList>();

const UserNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Tabs" component={TripsTab} options={{ headerShown: false }} />
      <Stack.Screen name="TripDetails" component={TripDetailsScreen} options={{ title: "Trip Details" }} />
      <Stack.Screen name="BookTicket" component={BookTicketScreen} options={{ title: "Book Ticket" }} />
    </Stack.Navigator>
  );
};

export default UserNavigator;

