import { create } from "zustand";
import { driverApi } from "../api/driver.api";
import { CreateTripPayload, LocationUpdate, Trip } from "../types/models";

interface DriverState {
  currentTrip?: Trip;
  lastLocationSentAt?: string;
  loading: boolean;
  createTrip: (payload: CreateTripPayload) => Promise<void>;
  endTrip: () => Promise<void>;
  sendLocation: (update: LocationUpdate) => Promise<void>;
  setLastLocation: (timestamp: string) => void;
}

export const driverStore = create<DriverState>((set, get) => ({
  currentTrip: undefined,
  lastLocationSentAt: undefined,
  loading: false,
  createTrip: async (payload) => {
    set({ loading: true });
    try {
      const trip = await driverApi.createTrip(payload);
      set({ currentTrip: trip, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },
  endTrip: async () => {
    const tripId = get().currentTrip?.id;
    if (!tripId) return;
    await driverApi.endTrip(tripId);
    set({ currentTrip: undefined, lastLocationSentAt: undefined });
  },
  sendLocation: async (update) => {
    await driverApi.sendLocationUpdate(update);
    set({ lastLocationSentAt: update.timestamp });
  },
  setLastLocation: (timestamp) => set({ lastLocationSentAt: timestamp })
}));

