import * as dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Parse natural text -> structured RFP
export async function parseRfpText(text) {
  const prompt = `You are an assistant that extracts RFP details. Return JSON with keys: title, items (array of {name, qty, specs}), budget, delivery_time, payment_terms, warranty. Input: ${text}`;
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 700
  });
  const content = res.choices?.[0]?.message?.content || "{}";
  try { return JSON.parse(content); } catch (e) { return { raw: content }; }
}

// Parse vendor reply -> structured proposal
export async function parseVendorEmail(emailText) {
  const prompt = `Extract proposal details from this vendor reply. Return JSON with keys: items (array of {name, unit_price, qty, total}), total_cost, delivery_days, warranty, terms, notes. Email: ${emailText}`;
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 700
  });
  const content = res.choices?.[0]?.message?.content || "{}";
  try { return JSON.parse(content); } catch (e) { return { raw: content }; }
}

// Generate recommendation
export async function generateRecommendation(proposals, rfp) {
  const prompt = `You are an RFP evaluator. Given an RFP: ${JSON.stringify(rfp)} and these proposals: ${JSON.stringify(proposals)}, produce JSON: {summary: string, scores: [{vendorId, score}], recommendation: {vendorId, reason}}`;
  const res = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 800
  });
  const content = res.choices?.[0]?.message?.content || "{}";
  try { return JSON.parse(content); } catch (e) { return { raw: content }; }
}
