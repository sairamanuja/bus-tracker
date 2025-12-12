import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../prisma.service";

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  list(search?: string) {
    return this.prisma.trip.findMany({
      where: search
        ? {
            OR: [
              { busNumber: { contains: search, mode: "insensitive" } },
              { title: { contains: search, mode: "insensitive" } }
            ]
          }
        : undefined,
      include: { stops: true }
    });
  }

  async get(tripId: string) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId }, include: { stops: true } });
    if (!trip) throw new NotFoundException("Trip not found");
    return trip;
  }

  async book(tripId: string, userId: string) {
    await this.ensureTripExists(tripId);
    const existing = await this.prisma.ticket.findFirst({ where: { tripId, userId } });
    if (existing) return existing;
    const qrToken = `ticket-${tripId}-${userId}-${Date.now()}`;
    return this.prisma.ticket.create({
      data: { tripId, userId, qrToken }
    });
  }

  async getTicket(tripId: string, userId: string) {
    const ticket = await this.prisma.ticket.findFirst({ where: { tripId, userId } });
    if (!ticket) throw new NotFoundException("Ticket not found");
    return ticket;
  }

  private async ensureTripExists(tripId: string) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new BadRequestException("Invalid trip");
  }
}

