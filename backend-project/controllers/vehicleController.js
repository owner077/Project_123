import Vehicle from "../models/Vehicle.js";

export const addVehicle = async (req, res) => {
  try {
    const { vehicleName, plateNumber, category, fuelType, capacity } = req.body;

    if (!vehicleName || vehicleName.trim().length < 2 || !/[a-zA-Z0-9]/.test(vehicleName)) {
      return res.status(400).json({ message: "Vehicle name must contain letters or numbers" });
    }
    if (!plateNumber || plateNumber.trim().length < 2 || !/[a-zA-Z0-9]/.test(plateNumber)) {
      return res.status(400).json({ message: "Plate number is invalid" });
    }
    if (!capacity || Number(capacity) < 1) {
      return res.status(400).json({ message: "Capacity must be at least 1" });
    }

    const vehicle = await Vehicle.create({
      vehicleName: vehicleName.trim(),
      plateNumber: plateNumber.trim(),
      category,
      fuelType,
      capacity: Number(capacity),
    });
    res.status(201).json(vehicle);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "Plate number already exists" });
    res.status(400).json({ message: err.message });
  }
};

export const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateVehicle = async (req, res) => {
  try {
    const { vehicleName, plateNumber, category, fuelType, capacity } = req.body;

    if (!vehicleName || vehicleName.trim().length < 2 || !/[a-zA-Z0-9]/.test(vehicleName)) {
      return res.status(400).json({ message: "Vehicle name must contain letters or numbers" });
    }
    if (!plateNumber || plateNumber.trim().length < 2 || !/[a-zA-Z0-9]/.test(plateNumber)) {
      return res.status(400).json({ message: "Plate number is invalid" });
    }
    if (!capacity || Number(capacity) < 1) {
      return res.status(400).json({ message: "Capacity must be at least 1" });
    }

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      { vehicleName: vehicleName.trim(), plateNumber: plateNumber.trim(), category, fuelType, capacity: Number(capacity) },
      { new: true, runValidators: true }
    );
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    res.json(vehicle);
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: "Plate number already exists" });
    res.status(400).json({ message: err.message });
  }
};

export const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    res.json({ message: "Vehicle deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
