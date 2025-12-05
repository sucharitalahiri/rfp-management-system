import express from "express";
import { sendRfp } from "../controllers/emailController.js";

const router = express.Router();
router.post("/send", sendRfp);
export default router;
