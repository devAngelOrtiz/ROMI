import { MedicalRecordRepository } from "../../medicalRecord/infrastructure/MedicalRecord.repository.js";
import { PatientSymptom, Symptom, SymptomEntity } from "../../symptoms/domain/symptom.js";
import { SymptomRepository } from "../../symptoms/infrastructure/symptom.repository.js";
import { Patient, PatientEntity } from "../domain/patient.js";
import { PatientRepository } from "../infrastructure/patient.repository.js";

export class PatientService {
	constructor(
		private repository: PatientRepository,
		private medicalRecordRepo: MedicalRecordRepository,
		private symptomRepo: SymptomRepository
	) {}

	async create(patientData: Patient): Promise<Patient> {
		try {
			const patient = new PatientEntity(patientData);

			const patientSaved = (await this.repository.create(patient)) as Patient;

			if (patient.medicalRecord) {
				patient.medicalRecord.patient = patientSaved._id as string;
				if (patient.medicalRecord.symptoms) {
					const symptomsData: Symptom[] = await Promise.all(
						patient.medicalRecord.symptoms.map(
							async (patientSymptom: PatientSymptom) => {
								const symptom: Symptom = new SymptomEntity({
									name: patientSymptom.symptom as string,
								});
								return await this.symptomRepo.findOrCreateByName(symptom);
							}
						)
					);
					patient.medicalRecord.symptoms.forEach(
						(symptom, i) => (symptom.symptom = symptomsData[i])
					);
				}

				patientSaved.medicalRecord = await this.medicalRecordRepo.create(
					patient.medicalRecord
				);
			}

			return patientSaved;
		} catch (err: any) {
			if (err.code === 11000) {
				throw new Error(`Patients_Alredy_Exists`);
			}
			throw err;
		}
	}

	async findAll(): Promise<Patient[]> {
		return this.repository.findAll();
	}

	async findById(id: string): Promise<Patient | null> {
		return this.repository.findById(id);
	}
}
