import { Schema, model } from "mongoose";
import { Intensity } from "../domain/symptom.js";

const SymptomSchema = new Schema(
  {
    name: { type: String, required: true },
    intensity: { type: String, enum: Object.values(Intensity), required: true, default: Intensity.Mild },
    notes: { type: String },
  },
  { timestamps: true }
);

SymptomSchema.index({ name: 1 });


export const SymptomModel = model("Symptom", SymptomSchema);