import express from "express";
import { createRfp, getRfp, getAllRfps, sendRfpToVendors, compareRfps } from "../controllers/rfpController.js";

const router = express.Router();

router.get("/test", (req, res) => res.json({ message: "RFP API working!" }));
router.get("/compare", compareRfps); 
router.post("/:id/send", sendRfpToVendors);
router.get("/", getAllRfps);
router.post("/", createRfp);   
router.get("/:id", getRfp);           

export default router;
