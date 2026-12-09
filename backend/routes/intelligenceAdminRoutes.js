
const express = require("express");
const mongoose = require("mongoose");

const ThreatReport = require("../models/ThreatReport");
const ThreatIntelligence = require("../models/ThreatIntelligence");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// ==========================================
// 1. VIEW ACTIVE ORGANIZATION THREAT REPORTS
// ==========================================
router.get("/reports", adminMiddleware, async (req, res) => {
  try {
    const reports = await ThreatReport.find({
      organizationId: { $ne: null },
      status: { $in: ["Pending", "Under Review"] }
    })
      .populate("user", "name email")
      .populate("organizationId", "organizationName officialEmail")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (error) {
    console.error("Admin report review error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch organization reports."
    });
  }
});

// ==========================================
// 2. VIEW PENDING THREAT INTELLIGENCE
// ==========================================
router.get("/pending", adminMiddleware, async (req, res) => {
  try {
    const intelligence = await ThreatIntelligence.find({
      verificationStatus: "Pending",
      published: false
    })
      .populate({
        path: "sourceReport",
        populate: [
          { path: "user", select: "name email" },
          {
            path: "organizationId",
            select: "organizationName officialEmail"
          }
        ]
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: intelligence.length,
      intelligence
    });
  } catch (error) {
    console.error("Pending intelligence error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch pending threat intelligence."
    });
  }
});

// ==========================================
// 3. PREPARE SANITIZED THREAT INTELLIGENCE
// ==========================================
router.post("/prepare/:reportId", adminMiddleware, async (req, res) => {
  try {
    const { reportId } = req.params;

    const {
      threatTitle,
      sanitizedDescription,
      recommendedAction
    } = req.body;

    if (!mongoose.isValidObjectId(reportId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID."
      });
    }

    if (
      typeof threatTitle !== "string" ||
      typeof sanitizedDescription !== "string" ||
      typeof recommendedAction !== "string" ||
      !threatTitle.trim() ||
      !sanitizedDescription.trim() ||
      !recommendedAction.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all sanitized intelligence details."
      });
    }

    const report = await ThreatReport.findById(reportId);

    if (!report || !report.organizationId) {
      return res.status(404).json({
        success: false,
        message: "Organization threat report not found."
      });
    }

    if (!["Pending", "Under Review"].includes(report.status)) {
      return res.status(400).json({
        success: false,
        message: "This report is not eligible for intelligence preparation."
      });
    }

    const existing = await ThreatIntelligence.findOne({
      sourceReport: report._id
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "Intelligence has already been prepared for this report."
      });
    }

    const intelligence = await ThreatIntelligence.create({
      sourceReport: report._id,
      category: report.category,
      threatTitle: threatTitle.trim(),
      sanitizedDescription: sanitizedDescription.trim(),
      recommendedAction: recommendedAction.trim(),
      verificationStatus: "Pending",
      published: false
    });

    return res.status(201).json({
      success: true,
      message: "Sanitized intelligence prepared for approval.",
      intelligence
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Intelligence has already been prepared for this report."
      });
    }

    console.error("Prepare intelligence error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to prepare threat intelligence."
    });
  }
});

// ==========================================
// 4. APPROVE AND PUBLISH INTELLIGENCE
// ==========================================
router.patch("/:id/approve", adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid intelligence ID."
      });
    }

    const intelligence = await ThreatIntelligence.findById(id);

    if (!intelligence) {
      return res.status(404).json({
        success: false,
        message: "Threat intelligence not found."
      });
    }

    if (intelligence.verificationStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "This intelligence has already been reviewed."
      });
    }

    // FIND ORIGINAL REPORT BEFORE UPDATING ANYTHING
    const report = await ThreatReport.findById(
      intelligence.sourceReport
    );

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Original threat report not found."
      });
    }

    // UPDATE INTELLIGENCE
    intelligence.verificationStatus = "Approved";
    intelligence.published = true;
    intelligence.approvedBy = req.user.id;
    intelligence.approvedAt = new Date();

    // UPDATE ORIGINAL REPORT
    report.status = "Resolved";

    // SAVE BOTH DOCUMENTS
    await Promise.all([
      intelligence.save(),
      report.save()
    ]);

    return res.status(200).json({
      success: true,
      message: "Threat intelligence approved and published. Original report marked as Resolved.",
      intelligence,
      report
    });

  } catch (error) {
    console.error("Approve intelligence error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to approve threat intelligence."
    });
  }
});

// ==========================================
// 5. REJECT INTELLIGENCE
// ==========================================
router.patch("/:id/reject", adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid intelligence ID."
      });
    }

    const intelligence = await ThreatIntelligence.findById(id);

    if (!intelligence) {
      return res.status(404).json({
        success: false,
        message: "Threat intelligence not found."
      });
    }

    if (intelligence.verificationStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "This intelligence has already been reviewed."
      });
    }

    intelligence.verificationStatus = "Rejected";
    intelligence.published = false;
    intelligence.approvedBy = req.user.id;
    intelligence.approvedAt = new Date();

    await intelligence.save();

    return res.status(200).json({
      success: true,
      message: "Threat intelligence rejected.",
      intelligence
    });

  } catch (error) {
    console.error("Reject intelligence error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reject threat intelligence."
    });
  }
});

// ==========================================
// 6. ACCEPT ORGANIZATION THREAT REPORT
// ==========================================
router.patch("/reports/:id/accept", adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID."
      });
    }

    const report = await ThreatReport.findOne({
      _id: id,
      organizationId: { $ne: null }
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Organization threat report not found."
      });
    }

    if (report.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending reports can be accepted."
      });
    }

    report.status = "Under Review";
    await report.save();

    return res.status(200).json({
      success: true,
      message: "Threat report accepted successfully.",
      report
    });

  } catch (error) {
    console.error("Accept report error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to accept threat report."
    });
  }
});

// ==========================================
// 7. REJECT ORGANIZATION THREAT REPORT
// ==========================================
router.patch("/reports/:id/reject", adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid report ID."
      });
    }

    const report = await ThreatReport.findOne({
      _id: id,
      organizationId: { $ne: null }
    });

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Organization threat report not found."
      });
    }

    if (report.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending reports can be rejected."
      });
    }

    report.status = "Rejected";
    await report.save();

    return res.status(200).json({
      success: true,
      message: "Threat report rejected successfully.",
      report
    });

  } catch (error) {
    console.error("Reject report error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reject threat report."
    });
  }
});

module.exports = router;
