export enum Intensity {
  Mild = "mild",
  Moderate = "moderate",
  Severe = "severe",
}

export enum PainLevel {
  Low = 1,
  Medium = 5,
  High = 10,
}

export interface Symptom {
  id?: string;
  name: string;
  intensity?: Intensity;
  notes?: string | null;
}

export class SymptomEntity implements Symptom {
  id?: string;
  name: string;
  intensity?: Intensity;
  notes?: string | null;

  constructor(symptom: Symptom) {
    if (!symptom.name) throw new Error("Name is required");
    //if (!symptom.intensity) throw new Error("intensity is required");

    this.id = symptom.id;
    this.name = symptom.name;
    this.intensity = symptom.intensity;
    this.notes = symptom.notes;
  }
}

export class PatientSymptom {
  symptom: string | SymptomEntity;   
  painLevel?: PainLevel;          
  notes?: string;
  //observedAt: Date;         

  constructor(patientSymptom: PatientSymptom) {
    if (!patientSymptom.symptom) throw new Error("symptom is required");
    if (patientSymptom.painLevel && !Object.values(PainLevel).includes(patientSymptom.painLevel)) {
      throw new Error("Invalid pain level");
    }
    
    this.symptom = patientSymptom.symptom;
    this.painLevel = patientSymptom.painLevel;
    this.notes = patientSymptom.notes;
    //this.observedAt = data.observedAt ?? new Date();
  }
}