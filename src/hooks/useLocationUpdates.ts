import { useEffect } from "react";
import * as TaskManager from "expo-task-manager";
import * as Location from "expo-location";
import { driverStore } from "../store/driver.store";
import { DRIVER_LOCATION_TASK, requestLocationPermission } from "../utils/location";

TaskManager.defineTask(DRIVER_LOCATION_TASK, async ({ data, error }) => {
  if (error) {
    console.warn("Background task error", error);
    return;
  }
  const { locations } = data as any;
  const location = locations?.[0];
  const state = driverStore.getState();
  if (location && state.currentTrip) {
    const { latitude, longitude, speed } = location.coords;
    const timestamp = new Date(location.timestamp).toISOString();
    await state.sendLocation({
      tripId: state.currentTrip.id,
      lat: latitude,
      lon: longitude,
      speed: speed ?? 0,
      timestamp
    });
  }
});

export const useLocationUpdates = () => {
  const { currentTrip } = driverStore();

  useEffect(() => {
    const startTask = async () => {
      if (!currentTrip) return;
      await requestLocationPermission();
      const hasStarted = await TaskManager.isTaskRegisteredAsync(DRIVER_LOCATION_TASK);
      if (!hasStarted) {
        await Location.startLocationUpdatesAsync(DRIVER_LOCATION_TASK, {
          accuracy: Location.Accuracy.Balanced,
          timeInterval: 180000,
          distanceInterval: 0,
          pausesUpdatesAutomatically: false
        });
      }
    };
    startTask();
    return () => {
      TaskManager.unregisterTaskAsync(DRIVER_LOCATION_TASK).catch(() => undefined);
    };
  }, [currentTrip]);
};

