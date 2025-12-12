import { Controller, Get, Query, Param, Post, UseGuards, Req } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";
import { TripsService } from "./trips.service";

@Controller("trips")
export class TripsController {
  constructor(private readonly trips: TripsService) {}

  @Get()
  list(@Query("search") search?: string) {
    return this.trips.list(search);
  }

  @Get(":tripId")
  get(@Param("tripId") tripId: string) {
    return this.trips.get(tripId);
  }

  @UseGuards(AuthGuard("jwt"))
  @Post(":tripId/book")
  book(@Param("tripId") tripId: string, @Req() req: any) {
    return this.trips.book(tripId, req.user.userId);
  }

  @UseGuards(AuthGuard("jwt"))
  @Get(":tripId/ticket")
  ticket(@Param("tripId") tripId: string, @Req() req: any) {
    return this.trips.getTicket(tripId, req.user.userId);
  }
}

