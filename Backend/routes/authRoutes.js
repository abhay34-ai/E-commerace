// routes/authRoutes.js
import express from "express";
import { register, login, logout , adminLogin,googleLogin} from "../controller/authController.js";

const router = express.Router();

// Routes 
router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.post("/adminlogin", adminLogin);
router.post("/google-login", googleLogin); 

export default router;







