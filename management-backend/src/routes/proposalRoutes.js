import express from "express";
import { compareProposals, listProposals } from "../controllers/proposalController.js";

const router = express.Router();

router.get("/", listProposals);             // ← ADD THIS
router.get("/compare/:rfpId", compareProposals);

export default router;