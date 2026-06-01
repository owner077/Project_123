import mongoose from "mongoose";

const tripSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicle", required: [true, "Vehicle is required"] },
  tripDistance: { type: Number, required: true, min: [0.1, "Distance must be greater than 0"] },
  transportCost: { type: Number, required: true, min: [1, "Cost must be greater than 0"] },
  tripDate: { type: Date, required: true, default: Date.now },
});

export default mongoose.model("Trip", tripSchema);
