import { Schema, Types, model } from "mongoose";
import { PainLevel } from "../../symptoms/domain/symptom.js";

const PatientSymptomSchema = new Schema({
  symptom: { type: Types.ObjectId, ref: "Symptom", required: true },
  painLevel: { type: String, enum: Object.values(PainLevel) },
  notes: { type: String },
});

const MedicalRecordSchema = new Schema(
  {
    patient: { type: Types.ObjectId, ref: "Patient", required: true },
    date: { type: Date, required: true },
    symptoms: { type: [PatientSymptomSchema], default: [] },
    notes: { type: String },
  },
  { timestamps: true }
);

MedicalRecordSchema.index({ patient: 1, date: -1 });

export const MedicalRecordModel = model("MedicalRecord", MedicalRecordSchema);