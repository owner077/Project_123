import express from "express";
import { addVehicle, getVehicles, updateVehicle, deleteVehicle } from "../controllers/vehicleController.js";
import isAuthenticated from "../middleware/auth.js";

const router = express.Router();

router.post("/", isAuthenticated, addVehicle);
router.get("/", isAuthenticated, getVehicles);
router.put("/:id", isAuthenticated, updateVehicle);
router.delete("/:id", isAuthenticated, deleteVehicle);

export default router;
