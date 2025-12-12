import React, { useEffect } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserNavigator from "./UserNavigator";
import DriverNavigator from "./DriverNavigator";
import LoginScreen from "../screens/auth/LoginScreen";
import RegisterScreen from "../screens/auth/RegisterScreen";
import { authStore } from "../store/auth.store";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  User: undefined;
  Driver: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  const { token, role, hydrateFromToken } = authStore();

  useEffect(() => {
    hydrateFromToken();
  }, [hydrateFromToken]);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!token ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      ) : role === "DRIVER" ? (
        <Stack.Screen name="Driver" component={DriverNavigator} />
      ) : (
        <Stack.Screen name="User" component={UserNavigator} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;

