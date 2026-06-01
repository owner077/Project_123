import express from "express";
import { login, logout, checkAuth } from "../controllers/authController.js";
import isAuthenticated from "../middleware/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", isAuthenticated, logout);
router.get("/check", checkAuth);

export default router;
