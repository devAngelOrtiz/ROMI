import { capitalizeName } from "../../util/string.js";
import { Symptom } from "../domain/symptom.js";
import { SymptomModel } from "./symptom.model.js";

export class SymptomRepository {
	async findOrCreateByName(symptom: Symptom): Promise<Symptom> {
		symptom.name = capitalizeName(symptom.name);

		const symptomDB = await SymptomModel.findOneAndUpdate(
			{ name: symptom.name },
			{ symptom },
			{ new: true, upsert: true }
		);
		return symptomDB.toObject();
	}
}

