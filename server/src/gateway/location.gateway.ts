import { WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";

@WebSocketGateway({ cors: true })
export class LocationGateway {
  @WebSocketServer()
  server!: Server;

  broadcastLocation(payload: { tripId: string; lat: number; lon: number; speed?: number; timestamp: string }) {
    this.server.emit("trip_location_update", {
      trip_id: payload.tripId,
      lat: payload.lat,
      lon: payload.lon,
      speed: payload.speed,
      timestamp: payload.timestamp
    });
  }
}

