import { DateTime } from "luxon";
import { isValidEmail, isValidPhone } from "../../util/validators.js";
import { MedicalRecord } from "../../medicalRecord/domain/MedicalRecord.js";

export enum Gender {
	Male = "male",
	Female = "female",
	Other = "other",
}

export interface Patient {
	_id?: string;
	firstName: string;
	lastName: string;
	birthdate: Date;
	gender?: Gender;
	contact?: {
		email: string;
		phone: string;
	};
	medicalRecords?: MedicalRecord[];
	medicalRecord?: MedicalRecord;

	createdAt?: Date;
	updatedAt?: Date;
}

export class PatientEntity implements Patient {
	_id?: string;
	firstName: string;
	lastName: string;
	birthdate: Date;
	gender?: Gender;
	contact?: {
		email: string;
		phone: string;
	};
	medicalRecords?: MedicalRecord[];
	medicalRecord?: MedicalRecord;
	createdAt?: Date;
	updatedAt?: Date;

	constructor(patient: Patient) {
		if (!patient.firstName || !patient.lastName) throw new Error("Name is required");
		if (patient.birthdate > new Date()) throw new Error("Invalid birthdate");
		if (patient.contact) {
			if (!isValidEmail(patient.contact.email)) throw new Error("Invalid email");
			if (!isValidPhone(patient.contact.phone)) throw new Error("Invalid phone number");
		}

		this._id = patient._id;
		this.firstName = patient.firstName;
		this.lastName = patient.lastName;
		this.birthdate = patient.birthdate;
		this.gender = patient.gender;
		this.contact = patient.contact;
		this.medicalRecord = patient.medicalRecord;
		this.medicalRecords = patient.medicalRecords || [];

		this.createdAt = patient.createdAt;
		this.updatedAt = patient.updatedAt;
	}

	getAge(): number {
		const birth = DateTime.fromJSDate(this.birthdate);
		const now = DateTime.now();
		return now.diff(birth, "years").years | 0;
	}
}
