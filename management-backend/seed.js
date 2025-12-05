import mongoose from "mongoose";
import dotenv from "dotenv";
import Vendor from "./src/models/Vendor.js";
import Proposal from "./src/models/Proposal.js";

dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected!");

    // Clear old data
    await Vendor.deleteMany({});
    await Proposal.deleteMany({});
    console.log("Old data removed.");

    // Create Vendors
    const vendors = await Vendor.insertMany([
      {
        name: "ABC Traders",
        email: "abc@gmail.com",
        category: "Furniture",
        contact: "9999999999",
      },
      {
        name: "Tech Supplies Ltd",
        email: "techsup@gmail.com",
        category: "Electronics",
        contact: "8888888888",
      },
    ]);

    console.log("Vendors inserted.");

    // Create Proposals
    await Proposal.insertMany([
      {
        vendorId: vendors[0].id,
        amount: 50000,
        description: "Office chairs",
        status: "Approved",
      },
      {
        vendorId: vendors[1].id,
        amount: 120000,
        description: "Laptops supply",
        status: "Pending",
      },
    ]);

    console.log("Proposals inserted.");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
