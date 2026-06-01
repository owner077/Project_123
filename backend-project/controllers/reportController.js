import Trip from "../models/Trip.js";
import Maintenance from "../models/Maintenance.js";

export const dailyTripReport = async (req, res) => {
  try {
    const { date } = req.query;
    const query = date
      ? {
          tripDate: {
            $gte: new Date(date),
            $lt: new Date(new Date(date).setDate(new Date(date).getDate() + 1)),
          },
        }
      : {};
    const trips = await Trip.find(query).populate("vehicle", "vehicleName plateNumber").sort({ tripDate: -1 });
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const maintenanceStatusReport = async (req, res) => {
  try {
    const records = await Maintenance.find()
      .populate("vehicle", "vehicleName plateNumber")
      .sort({ maintenanceDate: -1 });

    const result = records.map((r) => ({
      vehicleName: r.vehicle?.vehicleName || "N/A",
      plateNumber: r.vehicle?.plateNumber || "N/A",
      maintenanceType: r.maintenanceType,
      maintenanceCost: r.maintenanceCost,
      maintenanceDate: r.maintenanceDate,
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
