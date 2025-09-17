const express = require("express");
const router = express.Router();
const axios = require("axios");

const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_CLOUD_URL = "https://cloud.livekit.io/api";

function deployAgent(agentName) {
  return new Promise((resolve, reject) => {
    exec(
      `livekit agents deploy --name ${agentName} ./agents/${agentName}`,
      (error, stdout, stderr) => {
        if (error) return reject(error);
        console.log(`Agent ${agentName} deployed:\n`, stdout);
        resolve(stdout);
      }
    );
  });
}

router.get("/", async (req, res) => {
  try {
    await deployAgent("agent1");
    res.json({
      success: true,
      data: {
        LIVEKIT_API_KEY,
        LIVEKIT_API_SECRET,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch cars",
      error: error.message,
    });
  }
});

module.exports = router;
