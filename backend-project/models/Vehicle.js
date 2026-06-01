import mongoose from "mongoose";

const isValidText = (v) => v && v.trim().length >= 2 && /[a-zA-Z0-9]/.test(v);

const vehicleSchema = new mongoose.Schema({
  vehicleName: {
    type: String, required: true,
    validate: { validator: isValidText, message: "Vehicle name must contain letters or numbers" },
  },
  plateNumber: {
    type: String, required: true, unique: true,
    validate: { validator: isValidText, message: "Plate number is invalid" },
  },
  category: {
    type: String, required: true,
    enum: ["Sedan", "SUV", "Truck", "Bus", "Van", "Minibus", "Pickup", "Other"],
  },
  fuelType: {
    type: String, required: true,
    enum: ["Petrol", "Diesel", "Electric", "Hybrid", "CNG"],
  },
  capacity: { type: Number, required: true, min: [1, "Capacity must be at least 1"] },
});

export default mongoose.model("Vehicle", vehicleSchema);
