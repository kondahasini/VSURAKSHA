
const express = require("express");
const ThreatIntelligence = require("../models/ThreatIntelligence");

const router = express.Router();

// GET PUBLICLY APPROVED THREAT INTELLIGENCE
router.get("/", async (req, res) => {
  try {
    const intelligence = await ThreatIntelligence.find({
      verificationStatus: "Approved",
      published: true
    })
      .select(
        "category threatTitle sanitizedDescription recommendedAction createdAt"
      )
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: intelligence.length,
      intelligence
    });

  } catch (error) {
    console.error("Public intelligence error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to fetch threat intelligence."
    });
  }
});

module.exports = router;
