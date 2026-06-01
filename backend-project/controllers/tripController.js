import Trip from "../models/Trip.js";

export const addTrip = async (req, res) => {
  try {
    const { vehicle, tripDistance, transportCost, tripDate } = req.body;

    if (!vehicle) return res.status(400).json({ message: "Please select a vehicle" });
    if (!tripDistance || Number(tripDistance) < 0.1) return res.status(400).json({ message: "Distance must be greater than 0" });
    if (!transportCost || Number(transportCost) < 1) return res.status(400).json({ message: "Cost must be greater than 0" });

    const trip = await Trip.create({ vehicle, tripDistance: Number(tripDistance), transportCost: Number(transportCost), tripDate });
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find().populate("vehicle", "vehicleName plateNumber").sort({ tripDate: -1 });
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateTrip = async (req, res) => {
  try {
    const { vehicle, tripDistance, transportCost, tripDate } = req.body;

    if (!vehicle) return res.status(400).json({ message: "Please select a vehicle" });
    if (!tripDistance || Number(tripDistance) < 0.1) return res.status(400).json({ message: "Distance must be greater than 0" });
    if (!transportCost || Number(transportCost) < 1) return res.status(400).json({ message: "Cost must be greater than 0" });

    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { vehicle, tripDistance: Number(tripDistance), transportCost: Number(transportCost), tripDate },
      { new: true, runValidators: true }
    );
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json(trip);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);
    if (!trip) return res.status(404).json({ message: "Trip not found" });
    res.json({ message: "Trip deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
