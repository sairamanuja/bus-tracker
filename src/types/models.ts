export type Role = "USER" | "DRIVER";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  token?: string;
}

export interface Stop {
  id: string;
  name: string;
  lat: number;
  lon: number;
  etaMinutes?: number;
}

export interface Trip {
  id: string;
  busNumber: string;
  title: string;
  startTime: string;
  stops: Stop[];
  status: "SCHEDULED" | "STARTED" | "COMPLETED";
  driverId?: string;
}

export interface Ticket {
  id: string;
  tripId: string;
  qrToken: string;
  purchasedAt: string;
}

export interface LocationUpdate {
  tripId: string;
  lat: number;
  lon: number;
  speed?: number;
  timestamp: string;
}

export interface CreateTripPayload {
  busNumber: string;
  title: string;
  startTime: string;
  stops: Stop[];
}

