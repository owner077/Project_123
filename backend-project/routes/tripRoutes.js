import express from "express";
import { addTrip, getTrips, updateTrip, deleteTrip } from "../controllers/tripController.js";
import isAuthenticated from "../middleware/auth.js";

const router = express.Router();

router.post("/", isAuthenticated, addTrip);
router.get("/", isAuthenticated, getTrips);
router.put("/:id", isAuthenticated, updateTrip);
router.delete("/:id", isAuthenticated, deleteTrip);

export default router;
