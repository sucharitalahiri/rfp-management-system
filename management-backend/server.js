import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import rfpRoutes from "./src/routes/rfpRoutes.js";
import vendorRoutes from "./src/routes/vendorRoutes.js";
import emailRoutes from "./src/routes/emailRoutes.js";
import proposalRoutes from "./src/routes/proposalRoutes.js";
// import { startImapPolling } from "./src/services/emailService.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("RFP Management API running"));

app.use("/api/rfp", rfpRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/email", emailRoutes);
app.use("/api/proposals", proposalRoutes);

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);

      // startImapPolling().catch(e => 
      //   console.error("IMAP start failed", e.message)
      // );
    });
  })
  .catch(err => console.error("MongoDB Error:", err));
