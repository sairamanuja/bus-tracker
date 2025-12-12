import { create } from "zustand";
import { tripsApi } from "../api/trips.api";
import { Ticket, Trip } from "../types/models";

interface TripsState {
  trips: Trip[];
  selectedTrip?: Trip;
  ticket?: Ticket;
  loading: boolean;
  fetchTrips: (search?: string) => Promise<void>;
  fetchTripDetails: (tripId: string) => Promise<void>;
  bookTicket: (tripId: string) => Promise<void>;
  loadTicket: (tripId: string) => Promise<void>;
}

export const tripsStore = create<TripsState>((set) => ({
  trips: [],
  selectedTrip: undefined,
  ticket: undefined,
  loading: false,
  fetchTrips: async (search) => {
    set({ loading: true });
    try {
      const data = await tripsApi.listTrips(search);
      set({ trips: data, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },
  fetchTripDetails: async (tripId) => {
    set({ loading: true });
    try {
      const trip = await tripsApi.getTrip(tripId);
      set({ selectedTrip: trip, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },
  bookTicket: async (tripId) => {
    set({ loading: true });
    try {
      const ticket = await tripsApi.bookTicket(tripId);
      set({ ticket, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },
  loadTicket: async (tripId) => {
    try {
      const ticket = await tripsApi.getTicket(tripId);
      set({ ticket });
    } catch (err) {
      // ignore missing ticket
    }
  }
}));

