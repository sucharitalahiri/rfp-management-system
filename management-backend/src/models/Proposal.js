import mongoose from "mongoose";

const ProposalSchema = new mongoose.Schema({
  rfpId: { type: mongoose.Schema.Types.ObjectId, ref: "Rfp" },
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  raw_email_text: String,
  parsed: { type: Object, default: {} },
  ai_summary: String,
  ai_score: Number,
  receivedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model("Proposal", ProposalSchema);
