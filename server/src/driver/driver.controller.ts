import { Body, Controller, Param, Post, Req, UseGuards, ForbiddenException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { DriverService } from "./driver.service";
import { Role } from "../common/types";

@UseGuards(AuthGuard("jwt"))
@Controller("driver")
export class DriverController {
  constructor(private readonly driver: DriverService) {}

  @Post("trips")
  createTrip(@Body() body: any, @Req() req: any) {
    this.ensureDriver(req);
    return this.driver.createTrip({
      ...body,
      driverId: req.user.userId
    });
  }

  @Post("location/update")
  sendLocation(@Body() body: any, @Req() req: any) {
    this.ensureDriver(req);
    return this.driver.sendLocation({
      tripId: body.trip_id || body.tripId,
      lat: body.lat,
      lon: body.lon,
      speed: body.speed,
      timestamp: body.timestamp || new Date().toISOString()
    });
  }

  @Post("verify-ticket")
  verifyTicket(@Body("qr_token") qrToken: string, @Req() req: any) {
    this.ensureDriver(req);
    return this.driver.verifyTicket(qrToken);
  }

  @Post("trips/:tripId/end")
  endTrip(@Param("tripId") tripId: string, @Req() req: any) {
    this.ensureDriver(req);
    return this.driver.endTrip(tripId, req.user.userId);
  }

  private ensureDriver(req: any) {
    if (req.user?.role !== Role.DRIVER) {
      throw new ForbiddenException("Driver role required");
    }
  }
}

