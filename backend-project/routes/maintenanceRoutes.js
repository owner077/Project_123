import express from "express";
import { addMaintenance, getMaintenance, updateMaintenance, deleteMaintenance } from "../controllers/maintenanceController.js";
import isAuthenticated from "../middleware/auth.js";

const router = express.Router();

router.post("/", isAuthenticated, addMaintenance);
router.get("/", isAuthenticated, getMaintenance);
router.put("/:id", isAuthenticated, updateMaintenance);
router.delete("/:id", isAuthenticated, deleteMaintenance);

export default router;
