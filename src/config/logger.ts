import { pino } from "pino";
import fs from "fs";
import path from "path";

const logDir = path.resolve("./logs");
const userDir = path.join(logDir, "users");

if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
if (!fs.existsSync(userDir)) fs.mkdirSync(userDir);

function createLogger(name: string, pathLog: string) {
	const filePath = path.join(pathLog, `${name.toLowerCase()}.log`);
	const streams = [
		{ stream: fs.createWriteStream(filePath, { flags: "a" }) }, // archivo
		{
			stream: pino.transport({
				target: "pino-pretty",
				options: {
					colorize: true,
					translateTime: "HH:MM:ss Z",
					ignore: "pid,hostname",
				},
			}),
		},
	];

	return pino(
		{ level: "info", name, timestamp: pino.stdTimeFunctions.isoTime },
		pino.multistream(streams)
	);
}

export const apiLogger = createLogger("api", logDir);

export const reqLogger = createLogger("request", logDir);

export function getUserLogger(userId: string) {
	return createLogger(`User-${userId}`, userDir);
}
