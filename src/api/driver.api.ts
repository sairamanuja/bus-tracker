import { http } from "./http";
import { CreateTripPayload, LocationUpdate, Trip } from "../types/models";

export const driverApi = {
  createTrip: async (payload: CreateTripPayload) => {
    const { data } = await http.post<Trip>("/driver/trips", payload);
    return data;
  },
  sendLocationUpdate: async (update: LocationUpdate) => {
    const { data } = await http.post("/driver/location/update", {
      trip_id: update.tripId,
      lat: update.lat,
      lon: update.lon,
      speed: update.speed,
      timestamp: update.timestamp
    });
    return data;
  },
  verifyTicket: async (qrToken: string) => {
    const { data } = await http.post("/driver/verify-ticket", { qr_token: qrToken });
    return data;
  },
  endTrip: async (tripId: string) => {
    const { data } = await http.post(`/driver/trips/${tripId}/end`);
    return data;
  }
};

