import { FastifyInstance } from "fastify";
import { Patient } from "../domain/patient.js";

export async function patientController(api: FastifyInstance) {
	api.get("/", async () => {
		return api.services.patient.findAll();
	});

	api.post("/", async (request, reply) => {
		try {
			const patientData = request.body as Patient; 
			const createdPatient = await api.services.patient.create(patientData);
			reply.code(201).send(createdPatient);
		} catch (err: any) {
			reply.code(400).send({ error: err.message });
		}
	});

	api.get("/:id", async (request) => {
		const { id } = request.params as { id: string };
		return api.services.patient.findById(id);
	});
}
