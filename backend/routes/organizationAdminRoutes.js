
const express = require("express");
const mongoose = require("mongoose");

const Organization = require("../models/Organization");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// VIEW PENDING ORGANIZATION REQUESTS
router.get("/pending", adminMiddleware, async (req, res) => {
  try {
    const organizations = await Organization.find({
      emailVerified: true,
      approvalStatus: "Pending"
    })
      .select(
        "-emailOtpHash -emailOtpExpires -emailOtpAttempts"
      )
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: organizations.length,
      organizations
    });

  } catch (error) {
    console.error("Fetch pending organizations error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch organization requests."
    });
  }
});

// APPROVE ORGANIZATION
router.patch("/:id/approve", adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid organization ID."
      });
    }

    const organization = await Organization.findById(id);

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found."
      });
    }

    if (!organization.emailVerified) {
      return res.status(400).json({
        success: false,
        message: "Organization email must be verified first."
      });
    }

    if (organization.approvalStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "This organization has already been reviewed."
      });
    }

    organization.approvalStatus = "Approved";
    organization.approvedBy = req.user.id;
    organization.approvedAt = new Date();
    organization.rejectionReason = "";

    await organization.save();

    return res.json({
      success: true,
      message: "Organization approved successfully.",
      organization: {
        _id: organization._id,
        organizationName: organization.organizationName,
        officialEmail: organization.officialEmail,
        emailVerified: organization.emailVerified,
        approvalStatus: organization.approvalStatus,
        approvedBy: organization.approvedBy,
        approvedAt: organization.approvedAt
      }
    });

  } catch (error) {
    console.error("Organization approval error:", error);

    return res.status(500).json({
      success: false,
      message: "Organization approval failed."
    });
  }
});

// REJECT ORGANIZATION
router.patch("/:id/reject", adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid organization ID."
      });
    }

    const organization = await Organization.findById(id);

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found."
      });
    }

    if (!organization.emailVerified) {
      return res.status(400).json({
        success: false,
        message: "Organization email must be verified before review."
      });
    }

    if (organization.approvalStatus !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "This organization has already been reviewed."
      });
    }

    organization.approvalStatus = "Rejected";
    organization.approvedBy = req.user.id;
    organization.approvedAt = new Date();
    organization.rejectionReason =
      typeof rejectionReason === "string"
        ? rejectionReason.trim()
        : "";

    await organization.save();

    return res.json({
      success: true,
      message: "Organization rejected successfully.",
      organization: {
        _id: organization._id,
        organizationName: organization.organizationName,
        officialEmail: organization.officialEmail,
        approvalStatus: organization.approvalStatus,
        rejectionReason: organization.rejectionReason
      }
    });

  } catch (error) {
    console.error("Organization rejection error:", error);

    return res.status(500).json({
      success: false,
      message: "Organization rejection failed."
    });
  }
});

module.exports = router;
