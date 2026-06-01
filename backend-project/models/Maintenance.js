import mongoose from "mongoose";

const isValidText = (v) => v && v.trim().length >= 2 && /[a-zA-Z0-9]/.test(v);

const maintenanceSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: [true, "Vehicle is required"] },
  maintenanceType: {
    type: String, required: true,
    validate: { validator: isValidText, message: "Maintenance type must contain letters or numbers" },
  },
  maintenanceCost: { type: Number, required: true, min: [1, "Cost must be greater than 0"] },
  maintenanceDate: { type: Date, required: true, default: Date.now },
});

export default mongoose.model("Maintenance", maintenanceSchema);
