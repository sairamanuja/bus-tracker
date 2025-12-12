import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma.service";
import { Role } from "../common/types";
import { LocationGateway } from "../gateway/location.gateway";

interface CreateTripInput {
  title: string;
  busNumber: string;
  startTime: string;
  stops: { name: string; lat: number; lon: number; etaMinutes?: number }[];
  driverId: string;
}

interface LocationInput {
  tripId: string;
  lat: number;
  lon: number;
  speed?: number;
  timestamp: string;
}

@Injectable()
export class DriverService {
  constructor(private readonly prisma: PrismaService, private readonly gateway: LocationGateway) {}

  async createTrip(input: CreateTripInput) {
    const driver = await this.prisma.user.findUnique({ where: { id: input.driverId } });
    if (!driver || driver.role !== Role.DRIVER) {
      throw new BadRequestException("Invalid driver");
    }
    return this.prisma.trip.create({
      data: {
        title: input.title,
        busNumber: input.busNumber,
        startTime: new Date(input.startTime),
        status: "STARTED",
        driverId: input.driverId,
        stops: { create: input.stops.map((s) => ({ name: s.name, lat: s.lat, lon: s.lon, etaMinutes: s.etaMinutes })) }
      },
      include: { stops: true }
    });
  }

  async sendLocation(update: LocationInput) {
    const trip = await this.prisma.trip.findUnique({ where: { id: update.tripId } });
    if (!trip) throw new BadRequestException("Trip not found");
    this.gateway.broadcastLocation(update);
    return { ok: true };
  }

  async verifyTicket(qrToken: string) {
    const ticket = await this.prisma.ticket.findUnique({ where: { qrToken } });
    if (!ticket) throw new NotFoundException("Ticket not found");
    return { valid: true, ticketId: ticket.id, userId: ticket.userId, tripId: ticket.tripId };
  }

  async endTrip(tripId: string, driverId: string) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip || trip.driverId !== driverId) {
      throw new NotFoundException("Trip not found");
    }
    return this.prisma.trip.update({
      where: { id: tripId },
      data: { status: "COMPLETED" }
    });
  }
}

