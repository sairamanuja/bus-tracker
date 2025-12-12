import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { Request, Response, NextFunction } from "express";
import * as cookieParser from "cookie-parser";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.use(cookieParser());
  // Simple request logger for debugging frontend/backend traffic.
  app.use((req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();
    res.on("finish", () => {
      const elapsed = Date.now() - start;
      // eslint-disable-next-line no-console
      console.log(`[HTTP] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${elapsed}ms)`);
    });
    next();
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true
    })
  );
  const port = process.env.PORT || 3000;
  // Bind to all interfaces so emulators/devices can reach the API.
  await app.listen(port, "0.0.0.0");
  // eslint-disable-next-line no-console
  console.log(`API running on http://localhost:${port}`);
}

bootstrap();

