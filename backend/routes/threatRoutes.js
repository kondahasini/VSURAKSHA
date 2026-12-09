
const express = require("express");
const ThreatReport = require("../models/ThreatReport");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// SUBMIT A THREAT REPORT
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { category, suspiciousContent, description } = req.body;

    if (
      !category?.trim() ||
      !suspiciousContent?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields."
      });
    }

    const report = await ThreatReport.create({
      user: req.user.id,

      // Organization ID comes from the authenticated user's token,
      // never from the frontend request.
      organizationId: req.user.organizationId || null,

      category: category.trim(),
      suspiciousContent: suspiciousContent.trim(),
      description: description.trim()
    });

    res.status(201).json({
      success: true,
      message: "Threat report submitted successfully!",
      report
    });

  } catch (error) {
    console.error("Threat report error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not submit threat report."
    });
  }
});

// GET REPORTS FOR THE LOGGED-IN USER OR THEIR ORGANIZATION
router.get("/my-reports", authMiddleware, async (req, res) => {
  try {
    let filter;

    if (req.user.organizationId) {
      // Organization members can see reports from their own organization.
      filter = {
        organizationId: req.user.organizationId
      };
    } else {
      // Normal users can see only their own reports.
      filter = {
        user: req.user.id,
        organizationId: null
      };
    }

    const reports = await ThreatReport.find(filter)
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: reports.length,
      reports
    });

  } catch (error) {
    console.error("Fetch reports error:", error.message);

    res.status(500).json({
      success: false,
      message: "Could not fetch your reports."
    });
  }
});

module.exports = router;
