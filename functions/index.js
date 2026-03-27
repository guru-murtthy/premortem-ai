const functions = require("firebase-functions");
const fetch = require("node-fetch");

exports.claudeProxy = functions.https.onRequest(async (req, res) => {
  // Allow your Firebase domain + localhost for dev
  const allowedOrigins = [
    "https://premortem-ai-gururaj.web.app",
    "https://premortem-ai-gururaj.firebaseapp.com",
    "http://localhost:3000",
    "http://127.0.0.1:5500",
  ];

  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
  }
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight
  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    // Use environment variable instead of deprecated functions.config()
    const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
    if (!ANTHROPIC_API_KEY) {
      console.error("Missing ANTHROPIC_API_KEY environment variable");
      return res.status(401).json({ error: "API key not configured" });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (error) {
    console.error("Proxy error:", error);
    res.status(500).json({ error: "Proxy request failed", detail: error.message });
  }
});
