import { MedicalRecordRepository } from "./medicalRecord/infrastructure/MedicalRecord.repository.js";
import { PatientRepository } from "./patients/infrastructure/patient.repository.js";
import { SymptomRepository } from "./symptoms/infrastructure/symptom.repository.js";

export const repositories = {
	patient: new PatientRepository(),
	medicalRecord: new MedicalRecordRepository(),
	symptom: new SymptomRepository(),

};

export type RepositoriesI = typeof repositories;
