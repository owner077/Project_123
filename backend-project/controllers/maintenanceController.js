import Maintenance from "../models/Maintenance.js";

export const addMaintenance = async (req, res) => {
  try {
    const { vehicle, maintenanceType, maintenanceCost, maintenanceDate } = req.body;

    if (!vehicle) return res.status(400).json({ message: "Please select a vehicle" });
    if (!maintenanceType || maintenanceType.trim().length < 2 || !/[a-zA-Z0-9]/.test(maintenanceType)) {
      return res.status(400).json({ message: "Maintenance type must contain letters or numbers" });
    }
    if (!maintenanceCost || Number(maintenanceCost) < 1) return res.status(400).json({ message: "Cost must be greater than 0" });

    const record = await Maintenance.create({
      vehicle,
      maintenanceType: maintenanceType.trim(),
      maintenanceCost: Number(maintenanceCost),
      maintenanceDate,
    });
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getMaintenance = async (req, res) => {
  try {
    const records = await Maintenance.find().populate("vehicle", "vehicleName plateNumber").sort({ maintenanceDate: -1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateMaintenance = async (req, res) => {
  try {
    const { vehicle, maintenanceType, maintenanceCost, maintenanceDate } = req.body;

    if (!vehicle) return res.status(400).json({ message: "Please select a vehicle" });
    if (!maintenanceType || maintenanceType.trim().length < 2 || !/[a-zA-Z0-9]/.test(maintenanceType)) {
      return res.status(400).json({ message: "Maintenance type must contain letters or numbers" });
    }
    if (!maintenanceCost || Number(maintenanceCost) < 1) return res.status(400).json({ message: "Cost must be greater than 0" });

    const record = await Maintenance.findByIdAndUpdate(
      req.params.id,
      { vehicle, maintenanceType: maintenanceType.trim(), maintenanceCost: Number(maintenanceCost), maintenanceDate },
      { new: true, runValidators: true }
    );
    if (!record) return res.status(404).json({ message: "Not found" });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteMaintenance = async (req, res) => {
  try {
    const record = await Maintenance.findByIdAndDelete(req.params.id);
    if (!record) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
