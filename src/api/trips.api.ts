import { http } from "./http";
import { Ticket, Trip } from "../types/models";

export const tripsApi = {
  listTrips: async (search?: string) => {
    const { data } = await http.get<Trip[]>("/trips", {
      params: { search }
    });
    return data;
  },
  getTrip: async (tripId: string) => {
    const { data } = await http.get<Trip>(`/trips/${tripId}`);
    return data;
  },
  bookTicket: async (tripId: string) => {
    const { data } = await http.post<Ticket>(`/trips/${tripId}/book`);
    return data;
  },
  getTicket: async (tripId: string) => {
    const { data } = await http.get<Ticket>(`/trips/${tripId}/ticket`);
    return data;
  }
};

