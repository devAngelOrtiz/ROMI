import { Schema, model } from "mongoose";
import { Gender } from "../domain/patient.js";
import { emailRegex, phoneRegex } from "../../util/validators.js";

const PatientSchema = new Schema(
	{
		firstName: { type: String, required: true },
		lastName: { type: String, required: true },
		birthdate: { type: Date, required: true },
		gender: { type: String, enum: Object.values(Gender) },
		contact: {
			email: { type: String, match: emailRegex },
			phone: { type: String, match: phoneRegex },
		},
		//emergencyContact: {
		//	name: { type: String, required: true },
		//	relation: { type: String, enum: Object.values(EmergencyRelation), required: true },
		//	phone: { type: String, required: true, match: /^\+?[1-9]\d{1,14}$/ },
		//},
		//address: {
		//	street: { type: String, required: true },
		//	city: { type: String, required: true },
		//	state: { type: String, required: true },
		//	zip: { type: String, required: true },
		//},
	},
	{ timestamps: true }
);

PatientSchema.index({ firstName: 1, lastName: 1 }, { unique: true });

export const PatientModel = model("Patient", PatientSchema);
