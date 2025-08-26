import { Patient } from "../domain/patient.js";
import { PatientModel } from "./patient.model.js";

export class PatientRepository {
	async create(patient: Patient): Promise<Patient> {
		const createdPatient = await PatientModel.create(patient);
		return createdPatient.toObject() as unknown as Patient;
	}

	async findAll(): Promise<Patient[]> {
		await PatientModel.deleteMany();
		return await PatientModel.find();
  }

	async findById(id: string): Promise<Patient | null> {
		return await PatientModel.findById(id);
		
	}
}
