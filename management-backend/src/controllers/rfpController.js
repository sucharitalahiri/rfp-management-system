
import Rfp from "../models/Rfp.js";
import Vendor from "../models/Vendor.js";
import { parseRfpText } from "../services/aiService.js";
import { sendRfpEmail, formatRfpHtml } from "../services/emailService.js";


// ----------------------------------------------------
// 1. CREATE NEW RFP
// ----------------------------------------------------
export const createRfp = async (req, res) => {
  try {
    const { text, title } = req.body;
    if (!text) return res.status(400).json({ error: "text required" });

    // use AI to convert natural text → structured data
    const structured = await parseRfpText(text);

    const rfp = await Rfp.create({
      title: title || structured.title || "RFP",
      natural_text: text,
      structured,
      items: structured.items || [],
      budget: structured.budget,
      delivery_time: structured.delivery_time,
      payment_terms: structured.payment_terms,
      warranty: structured.warranty
    });

    res.status(201).json(rfp);
  } catch (err) {
    console.error("createRfp error:", err);
    res.status(500).json({ error: err.message });
  }
};


// ----------------------------------------------------
// 2. GET A SINGLE RFP
// ----------------------------------------------------
export const getRfp = async (req, res) => {
  try {
    const rfp = await Rfp.findById(req.params.id);
    if (!rfp) return res.status(404).json({ error: "not found" });
    res.json(rfp);
  } catch (err) {
    console.error("getRfp error:", err);
    res.status(500).json({ error: err.message });
  }
};


// ----------------------------------------------------
// 3. GET ALL RFPS
// ----------------------------------------------------
export const getAllRfps = async (req, res) => {
  try {
    const rfps = await Rfp.find();
    res.json(rfps);
  } catch (err) {
    console.error("getAllRfps error:", err);
    res.status(500).json({ error: err.message });
  }
};


// ----------------------------------------------------
// 4. SEND RFP TO VENDORS (EMAIL)
// ----------------------------------------------------
export const sendRfpToVendors = async (req, res) => {
  try {
    const rfpId = req.params.id;
    const { vendorIds } = req.body; // array optional

    const rfp = await Rfp.findById(rfpId);
    if (!rfp) return res.status(404).json({ error: "RFP not found" });

    let vendors;

    if (Array.isArray(vendorIds) && vendorIds.length > 0) {
      vendors = await Vendor.find({ _id: { $in: vendorIds } });
    } else {
      vendors = await Vendor.find(); // send to all vendors
    }

    if (!vendors || vendors.length === 0) {
      return res.status(400).json({ error: "No vendors to send to" });
    }

    const html = formatRfpHtml(rfp);
    const subject = `RFP: ${rfp.title || rfp._id}`;

    const results = [];

    for (const v of vendors) {
      try {
        const info = await sendRfpEmail(v.email, subject, html);
        results.push({
          vendor: v._id,
          email: v.email,
          ok: true,
          info: info.messageId || info.response
        });
      } catch (e) {
        console.error("Email failed:", v.email, e.message);
        results.push({
          vendor: v._id,
          email: v.email,
          ok: false,
          error: e.message
        });
      }
    }

    res.json({ message: "Send attempted", results });

  } catch (err) {
    console.error("sendRfpToVendors error:", err);
    res.status(500).json({ error: err.message });
  }
};


// ----------------------------------------------------
// 5. COMPARE TWO RFPS
// ----------------------------------------------------
export const compareRfps = async (req, res) => {
  try {
    const { id1, id2 } = req.query;

    if (!id1 || !id2)
      return res.status(400).json({ error: "Provide id1 and id2 query params" });

    const [a, b] = await Promise.all([
      Rfp.findById(id1).lean(),
      Rfp.findById(id2).lean()
    ]);

    if (!a || !b)
      return res.status(404).json({ error: "One or both RFPs not found" });

    // Budget comparison
    const budgetA = Number(a.budget || 0);
    const budgetB = Number(b.budget || 0);
    const budgetDiff = budgetA - budgetB;

    // Delivery time comparison
    const parseDays = (str) => {
      if (!str) return null;
      const d1 = String(str).match(/(\d+)\s*day/);
      if (d1) return Number(d1[1]);
      const d2 = String(str).match(/(\d+)\s*d\b/);
      if (d2) return Number(d2[1]);
      return null;
    };

    const deliveryA = parseDays(a.delivery_time);
    const deliveryB = parseDays(b.delivery_time);

    // Items comparison
    const itemsA = (a.items || []).map(i => (i.name || "").toLowerCase());
    const itemsB = (b.items || []).map(i => (i.name || "").toLowerCase());

    const itemsInAnotB = itemsA.filter(x => !itemsB.includes(x));
    const itemsInBnotA = itemsB.filter(x => !itemsA.includes(x));

    // Scoring logic
    const scoreFor = (rfp, other) => {
      let score = 50;

      if (rfp.budget && other.budget) {
        score += (other.budget - rfp.budget) /
                 Math.max(1, other.budget) * 25;
      }

      const rd = parseDays(rfp.delivery_time);
      const od = parseDays(other.delivery_time);

      if (rd != null && od != null) {
        score += (od - rd) * 2;
      }

      return Math.round(Math.max(0, Math.min(100, score)));
    };

    const scoreA = scoreFor(a, b);
    const scoreB = scoreFor(b, a);

    const summary = {
      budgetA,
      budgetB,
      budgetDiff,
      deliveryA,
      deliveryB,
      itemsInAnotB,
      itemsInBnotA,
      scoreA,
      scoreB,
      recommended:
        scoreA > scoreB
          ? { id: a._id, score: scoreA }
          : { id: b._id, score: scoreB }
    };

    res.json({ a, b, summary });

  } catch (err) {
    console.error("compareRfps error:", err);
    res.status(500).json({ error: err.message });
  }
};



export default {
  createRfp,
  getRfp,
  getAllRfps,
  sendRfpToVendors,
  compareRfps
};
