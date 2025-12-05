import mongoose from "mongoose";

const ItemSchema = new mongoose.Schema({
  name: String,
  qty: Number,
  specs: String
}, { _id: false });

const RfpSchema = new mongoose.Schema({
  title: String,
  natural_text: { type: String, required: true },
  structured: { type: Object, default: {} },
  items: [ItemSchema],
  budget: Number,
  delivery_time: String,
  payment_terms: String,
  warranty: String
}, { timestamps: true });

export default mongoose.model("Rfp", RfpSchema);
