import Rfp from "../models/Rfp.js";
import Vendor from "../models/Vendor.js";
import { sendRfpEmail } from "../services/emailService.js";

export const sendRfp = async (req, res) => {
  try {
    const { rfpId, vendorIds } = req.body;
    if (!rfpId || !vendorIds) return res.status(400).json({ error: "rfpId & vendorIds required" });

    const rfp = await Rfp.findById(rfpId);
    const vendors = await Vendor.find({ _id: { $in: vendorIds } });

    if (!rfp) return res.status(404).json({ error: "RFP not found" });

    const html = `<h2>RFP: ${rfp.title}</h2><pre>${JSON.stringify(rfp.structured, null, 2)}</pre>
      <p>Reply with subject containing RFP:${rfp._id} so we can auto-match your response.</p>`;

    const results = [];
    for (const v of vendors) {
      const info = await sendRfpEmail(v.email, `New RFP: ${rfp.title} (RFP:${rfp._id})`, html);
      results.push({ vendor: v.email, info: info.messageId || info });
    }

    res.json({ message: "sent", results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
