import dotenv from "dotenv";
import { apiLogger } from "./logger.js";
import { z } from "zod";

dotenv.config();

const envErrors: string[] = [];

function verifyEnv<T extends z.ZodTypeAny>(schema: T): z.infer<T> {
	const result = schema.safeParse(process.env);
	if (!result.success) {
		result.error.issues.forEach((issue) =>
			envErrors.push(`- ${issue.path.join(".")}: ${issue.message}`)
		);
		apiLogger.error("ERROR CRITICO: Variables de entorno inválidas");
		envErrors.forEach((err) => apiLogger.error(err));
		process.exit(1);
	}
	return result.data;
}

const dbEnvSchema = z.object({
	MONGO_URI: z.string().startsWith("mongodb"),
	DB_NAME: z.string().min(2).max(40).default("test"),	
});
export const db = verifyEnv(dbEnvSchema);

const serverSchema = z.object({
	PORT: z
		.string()
		.transform((val) => Number(val))
		.refine((val) => !isNaN(val)),
	HOST: z.string().default("0.0.0.0"),
});

export const server = verifyEnv(serverSchema);
