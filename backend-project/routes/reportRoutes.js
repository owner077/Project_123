import express from "express";
import { dailyTripReport, maintenanceStatusReport } from "../controllers/reportController.js";
import isAuthenticated from "../middleware/auth.js";

const router = express.Router();

router.get("/daily-trips", isAuthenticated, dailyTripReport);
router.get("/maintenance-status", isAuthenticated, maintenanceStatusReport);

export default router;
