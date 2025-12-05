import Proposal from "../models/Proposal.js";
import Rfp from "../models/Rfp.js";
import { generateRecommendation } from "../services/aiService.js";

/**
 * GET /api/proposals
 * List all proposals
 */
export const listProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find()
      .populate("vendorId", "name email contact category")
      .populate("rfpId", "title description budget");

    res.json(proposals);
  } catch (err) {
    console.error("Error fetching proposals:", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/proposals/compare/:rfpId
 * Compare proposals for one RFP using AI
 */
export const compareProposals = async (req, res) => {
  try {
    const { rfpId } = req.params;

    const proposals = await Proposal.find({ rfpId })
      .populate("vendorId", "name email");

    const rfp = await Rfp.findById(rfpId);

    if (!rfp) {
      return res.status(404).json({ error: "RFP not found" });
    }

    const ai = await generateRecommendation(proposals, rfp);

    res.json({ proposals, ai });
  } catch (err) {
    console.error("Error comparing proposals:", err);
    res.status(500).json({ error: err.message });
  }
};
