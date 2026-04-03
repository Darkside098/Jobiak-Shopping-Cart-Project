const { createLogger, format, transports } = require("winston");
const path = require("path");

const logFormat = format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.printf(({ level, message, timestamp }) => {
    return `${timestamp} [${level.toUpperCase()}]: ${message}`;
    })
);

const isTest = process.env.NODE_ENV === "test";

const logger = createLogger({
    level: "info",
    format: logFormat,
    transports: isTest
    ? [
        new transports.Console()
        ]
    : [
        // Console logs
        //new transports.Console(),
        // Info logs
        new transports.File({
            filename: path.join("logs", "app.log"),
            level: "info"
        }),
        // Error logs
        new transports.File({
            filename: path.join("logs", "error.log"),
            level: "error"
        })
        ]
});
module.exports = logger;
