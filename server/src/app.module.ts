import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "./auth/auth.module";
import { TripsModule } from "./trips/trips.module";
import { DriverModule } from "./driver/driver.module";
import { PrismaService } from "./prisma.service";
import { LocationGateway } from "./gateway/location.gateway";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || "devsecret",
      signOptions: { expiresIn: process.env.JWT_EXPIRES_IN || "15m" }
    }),
    AuthModule,
    TripsModule,
    DriverModule
  ],
  providers: [PrismaService, LocationGateway]
})
export class AppModule {}

