import { Module } from "@nestjs/common";
import { DriverService } from "./driver.service";
import { DriverController } from "./driver.controller";
import { PrismaService } from "../prisma.service";
import { TripsService } from "../trips/trips.service";
import { LocationGateway } from "../gateway/location.gateway";

@Module({
  controllers: [DriverController],
  providers: [DriverService, PrismaService, TripsService, LocationGateway]
})
export class DriverModule {}

