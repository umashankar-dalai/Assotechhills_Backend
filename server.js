// server.js
import express from "express";
import fetch from "node-fetch"; // for making HTTP requests
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

/**
 * 🧠 This route receives data from your React app
 * and forwards it to the Totality CRM API.
 */
app.post("/api/leadsapi.php", async (req, res) => {
  try {
    const targetURL = "https://realtyx.totalityre.com/api/leadsapi.php?accesstoken=6868b6a077ae1f574b3ac496&accessapikey=8155f96983c1dd1699ba29116b1dd894";

    const crmResponse = await fetch(targetURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const text = await crmResponse.text();

    res.status(crmResponse.status).send(text);
  } catch (error) {
    console.error("Error forwarding to CRM:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while forwarding request to CRM.",
      error: error.message,
    });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Proxy server running at http://localhost:${PORT}`));
