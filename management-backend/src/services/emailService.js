// backend/src/services/emailService.js
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || "smtp.gmail.com",
  port: Number(process.env.EMAIL_PORT) || 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendRfpEmail(to, subject, html) {
  const info = await transporter.sendMail({
    from: `"Procurement" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
  return info;
}

/**
 * Helper to create a simple HTML email body from RFP object
 */
export function formatRfpHtml(rfp) {
  const title = rfp.title || "RFP";
  const natural = rfp.natural_text || "";
  const budget = rfp.budget ? `Budget: ${rfp.budget}` : "";
  const items = (rfp.items || [])
    .map((it, idx) => `<li>${it.name} - qty: ${it.qty || "-"} ${it.specs ? `(${it.specs})` : ""}</li>`)
    .join("");
  return `
    <div>
      <h2>${title}</h2>
      <p>${natural}</p>
      <p><strong>${budget}</strong></p>
      ${items ? `<ul>${items}</ul>` : ""}
      <p>Please reply with your proposal including unit prices, delivery time & warranty.</p>
    </div>
  `;
}
