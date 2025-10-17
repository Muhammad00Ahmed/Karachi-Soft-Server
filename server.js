// === server.js ===
// Express backend for OnlineNIC Domain Checker

import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";

// Load environment variables from .env
dotenv.config();

// Initialize app
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load credentials from .env
const { USER_ID, PASSWORD, API_KEY, API_URL } = process.env;

// Check if env values exist
if (!USER_ID || !PASSWORD || !API_KEY || !API_URL) {
  console.error("❌ Missing environment variables! Please check your .env file.");
  process.exit(1);
}

// === API Route ===
app.post("/api/check-domain", async (req, res) => {
  const { domain } = req.body;
  if (!domain) return res.status(400).json({ success: false, error: "No domain provided" });

  try {
    // Construct request to OnlineNIC OTE API
    const payload = new URLSearchParams({
      userid: USER_ID,
      password: PASSWORD,
      apikey: API_KEY,
      command: "CheckDomain",
      domain,
    });

    const response = await axios.post(API_URL, payload.toString(), {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      timeout: 15000, // 15 sec timeout
    });

    res.json({ success: true, data: response.data });
  } catch (error) {
    console.error("❌ Error checking domain:", error.message);
    res.status(500).json({
      success: false,
      error: error.message,
      details: error.response?.data || null,
    });
  }
});

// === Server Listen ===
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
