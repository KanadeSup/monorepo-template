import { Module } from "@nestjs/common";
import { LoggerModule } from "nestjs-pino";
import { HelloModule } from "./modules/hello/hello.module";

const isProduction = process.env.NODE_ENV === "production";
const loggerTargets = !isProduction
  ? [
      { target: "pino-pretty", options: { colorize: true } },
      {
        target: "pino/file",
        options: {
          destination: process.env.LOG_FILE_PATH ?? "./logs/app.log",
          mkdir: true,
        },
      },
    ]
  : [];

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        transport: {
          targets: loggerTargets,
        },
        level: process.env.NODE_ENV !== "production" ? (process.env.LOG_LEVEL ?? "debug") : "info",
      },
    }),
    HelloModule,
  ],
})
export class AppModule {}
