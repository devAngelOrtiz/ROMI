import { Patient } from "../../patients/domain/patient.js";
import { PatientSymptom } from "../../symptoms/domain/symptom.js";

export interface MedicalRecord {
  _id?: string;
  patient: string | Patient ;
  date: Date;
  symptoms: PatientSymptom[];
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export class MedicalRecordEntity implements MedicalRecord {
  _id?: string;
  patient: string | Patient ;
  date: Date;
  symptoms: PatientSymptom[];
  notes?: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(history: MedicalRecord) {
    if (!history.patient) throw new Error("Patient is required");
    if (!history.date) throw new Error("Date is required");
    if (!history.symptoms || history.symptoms.length === 0) throw new Error("At least one symptom is required");

    this._id = history._id;
    this.patient = history.patient;
    this.date = history.date;
    this.symptoms = history.symptoms;
    this.notes = history.notes;
    this.createdAt = history.createdAt;
    this.updatedAt = history.updatedAt;
  }
}
