Overview:
A fullstack system for creating, distributing, and evaluating RFPs. Automates email
sending/receiving, parses text using AI, and scores vendor responses.
Key Features:
• Create RFPs manually or through AI■powered text parsing.
• Manage vendors and send RFP emails directly.
• Receive vendor replies via webhook and auto■parse the offer.
• AI based scoring for vendor proposals.
• Simple React frontend for workflows.
Tech Stack:
Frontend: React (Vite)
Backend: Node.js, Express
Database: MongoDB + Mongoose
AI: OpenAI
Email: Nodemailer + Gmail SMTP
Setup Summary:
1. Backend: `npm install`, configure `.env`, run `npm start`.
2. Frontend: `npm install`, run `npm run dev`.
3. Requires Node 18+, MongoDB, Gmail App Password, OpenAI key.
API Highlights:
• POST /api/rfp – Create RFP
• GET /api/rfp – List all RFPs
• POST /api/email/inbound – Vendor email webhook
• GET/POST vendors – Manage vendor directory
Assumptions:
• Vendor emails follow standard structure.
• One vendor reply per RFP.
• No authentication needed for this assessment.
AI Tools Used:
• ChatGPT for parsing logic and debugging.
• Helped generate boilerplate and refine prompts