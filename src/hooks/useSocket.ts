import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { LocationUpdate } from "../types/models";

const SOCKET_URL = process.env.EXPO_PUBLIC_SOCKET_URL || "https://api.example.com";

interface Props {
  tripId?: string;
  onLocation: (update: LocationUpdate) => void;
}

export const useSocket = ({ tripId, onLocation }: Props) => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const socket = io(SOCKET_URL, { transports: ["websocket"] });
    socketRef.current = socket;

    const handler = (payload: any) => {
      if (!tripId || payload.trip_id !== tripId) return;
      const update: LocationUpdate = {
        tripId: payload.trip_id,
        lat: payload.lat,
        lon: payload.lon,
        timestamp: payload.timestamp,
        speed: payload.speed
      };
      onLocation(update);
    };

    socket.on("trip_location_update", handler);

    return () => {
      socket.off("trip_location_update", handler);
      socket.disconnect();
    };
  }, [tripId, onLocation]);
};

