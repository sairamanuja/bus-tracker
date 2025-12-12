import * as Location from "expo-location";

export const DRIVER_LOCATION_TASK = "SEND_DRIVER_LOCATION";

export const requestLocationPermission = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    throw new Error("Location permission not granted");
  }
  await Location.requestBackgroundPermissionsAsync();
};

export const formatRelativeTime = (iso?: string) => {
  if (!iso) return "N/A";
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins === 1) return "1 min ago";
  return `${mins} mins ago`;
};

