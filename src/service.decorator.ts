import { repositories } from "./repository.decorator.js";
import { PatientService } from "./patients/application/patient.service.js";

export const services = {
	patient: new PatientService(repositories.patient, repositories.medicalRecord, repositories.symptom),
};

export type ServicesI = typeof services;
