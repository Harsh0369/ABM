import { createLogger, format, transports } from "winston";
const { combine, timestamp, printf, colorize } = format;

const customFormat = printf(({ level, message, label, timestamp }) => {
  return `${timestamp} [${label}] [${level}]: ${message}`;
}); 

const logger = createLogger({
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        colorize(),
        customFormat
    ),
    transports: [
        new transports.Console(),
        new transports.File({ filename: 'combines.log' })
    ]
});

export { logger };