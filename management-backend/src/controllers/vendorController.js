import Vendor from "../models/Vendor.js";

export const addVendor = async (req, res) => {
  try {
    const v = await Vendor.create(req.body);
    res.status(201).json(v);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
