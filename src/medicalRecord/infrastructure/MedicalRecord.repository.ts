import { MedicalRecord } from "../domain/MedicalRecord.js";
import { MedicalRecordModel } from "./MedicalRecord.model.js";

export class MedicalRecordRepository {
  async findByPatient(patient:string): Promise<MedicalRecord[]> {
    return await MedicalRecordModel.find({ patient });
  }

  async create(medicalRecord: MedicalRecord): Promise<MedicalRecord> {
    const createdRecord = await MedicalRecordModel.create(medicalRecord);
    return createdRecord.toObject() as unknown as MedicalRecord;
  }
}

