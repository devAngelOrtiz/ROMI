import { FastifyInstance } from "fastify";
import { patientController } from "./patient.controller.js";

export function patientRoutes(fastify: FastifyInstance) {
	fastify.register(patientController, { prefix: "/patients" });
}
