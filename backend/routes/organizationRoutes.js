
const express = require("express");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const mongoose = require("mongoose");

const Organization = require("../models/Organization");
const User = require("../models/user");
const transporter = require("../config/mailer");
const authMiddleware = require("../middleware/authMiddleware");
const ThreatReport = require("../models/ThreatReport");

const router = express.Router();

// Generate a secure six-digit OTP
function generateOTP() {
  return crypto.randomInt(100000, 1000000).toString();
}

// Hash OTP before saving it
function hashOTP(otp) {
  return crypto.createHash("sha256").update(otp).digest("hex");
}

// Check whether an organization is verified and approved
function checkOrganizationAccess(organization) {
  if (!organization.emailVerified) {
    return "Please verify your organization email first.";
  }

  if (organization.approvalStatus !== "Approved") {
    return `Your organization is ${organization.approvalStatus.toLowerCase()}. Admin approval is required.`;
  }

  return null;
}

// ORGANIZATION REGISTRATION
router.post("/register", async (req, res) => {
  let organization;
  let user;

  try {
    const {
      organizationName,
      officialEmail,
      password,
      contactPerson,
      phone,
      businessType
    } = req.body;

    if (
      !organizationName?.trim() ||
      !officialEmail?.trim() ||
      !password ||
      !contactPerson?.trim() ||
      !businessType?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required details."
      });
    }

    if (typeof password !== "string" || password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
      });
    }

    const normalizedEmail = officialEmail.trim().toLowerCase();
    const emailParts = normalizedEmail.split("@");

    if (
      emailParts.length !== 2 ||
      !emailParts[0] ||
      !emailParts[1] ||
      !emailParts[1].includes(".")
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "This email is already registered."
      });
    }

    const existingOrganization = await Organization.findOne({
      officialEmail: normalizedEmail
    });

    if (existingOrganization) {
      return res.status(409).json({
        success: false,
        message: "This organization email is already registered."
      });
    }

    const otp = generateOTP();
    const hashedOTP = hashOTP(otp);
    const hashedPassword = await bcrypt.hash(password, 12);

    organization = await Organization.create({
      organizationName: organizationName.trim(),
      officialEmail: normalizedEmail,
      emailDomain: emailParts[1],
      contactPerson: contactPerson.trim(),
      phone: phone ? String(phone).trim() : "",
      businessType: businessType.trim(),
      emailVerified: false,
      emailOtpHash: hashedOTP,
      emailOtpExpires: new Date(Date.now() + 5 * 60 * 1000),
      emailOtpAttempts: 0,
      approvalStatus: "Pending"
    });

    user = await User.create({
      name: contactPerson.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: "user",
      organizationId: organization._id,
      organizationRole: "owner"
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: normalizedEmail,
      subject: "VSURAKSHA - Email Verification",
      text: `Your VSURAKSHA verification OTP is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`
    });

    return res.status(201).json({
      success: true,
      message: "Registration submitted. Please check your email for the OTP.",
      organizationId: organization._id
    });

  } catch (error) {
    console.error("Organization registration error:", error);

    // Remove incomplete registration if an error occurs
    if (user) {
      await User.deleteOne({ _id: user._id }).catch(console.error);
    }

    if (organization) {
      await Organization.deleteOne({
        _id: organization._id
      }).catch(console.error);
    }

    return res.status(500).json({
      success: false,
      message: "Registration failed. Please try again."
    });
  }
});

// VERIFY ORGANIZATION EMAIL OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { organizationId, otp } = req.body;

    if (
      !organizationId ||
      !/^\d{6}$/.test(String(otp || ""))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid organization ID and six-digit OTP."
      });
    }

    if (!mongoose.isValidObjectId(organizationId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid organization ID."
      });
    }

    const organization = await Organization.findById(organizationId);

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found."
      });
    }

    if (organization.emailVerified) {
      return res.json({
        success: true,
        message: "Email is already verified.",
        approvalStatus: organization.approvalStatus
      });
    }

    if (
      !organization.emailOtpHash ||
      !organization.emailOtpExpires ||
      organization.emailOtpExpires < new Date()
    ) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please request a new one."
      });
    }

    if (organization.emailOtpAttempts >= 5) {
      return res.status(429).json({
        success: false,
        message: "Too many incorrect attempts. Please request a new OTP."
      });
    }

    const submittedHash = hashOTP(String(otp));

    const isValid = crypto.timingSafeEqual(
      Buffer.from(organization.emailOtpHash, "hex"),
      Buffer.from(submittedHash, "hex")
    );

    if (!isValid) {
      organization.emailOtpAttempts += 1;
      await organization.save();

      return res.status(400).json({
        success: false,
        message: "Incorrect OTP."
      });
    }

    organization.emailVerified = true;
    organization.emailOtpHash = null;
    organization.emailOtpExpires = null;
    organization.emailOtpAttempts = 0;

    await organization.save();

    return res.json({
      success: true,
      message: "Email verified successfully. Your organization is waiting for admin approval.",
      approvalStatus: organization.approvalStatus
    });

  } catch (error) {
    console.error("OTP verification error:", error);

    return res.status(500).json({
      success: false,
      message: "OTP verification failed."
    });
  }
});

// PRIVATE ORGANIZATION DASHBOARD
router.get("/dashboard", authMiddleware, async (req, res) => {
  try {
    if (!req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: "Organization access only."
      });
    }

    const organization = await Organization.findById(
      req.user.organizationId
    ).select(
      "organizationName officialEmail businessType approvalStatus emailVerified"
    );

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found."
      });
    }

    // Allow dashboard access only after email verification and admin approval
    const accessError = checkOrganizationAccess(organization);

    if (accessError) {
      return res.status(403).json({
        success: false,
        message: accessError,
        approvalStatus: organization.approvalStatus,
        emailVerified: organization.emailVerified
      });
    }

    const filter = {
      organizationId: organization._id
    };

    const [
      totalReports,
      pendingReports,
      underReviewReports,
      resolvedReports,
      recentReports
    ] = await Promise.all([
      ThreatReport.countDocuments(filter),

      ThreatReport.countDocuments({
        ...filter,
        status: "Pending"
      }),

      ThreatReport.countDocuments({
        ...filter,
        status: "Under Review"
      }),

      ThreatReport.countDocuments({
        ...filter,
        status: "Resolved"
      }),

      ThreatReport.find(filter)
        .sort({ createdAt: -1 })
        .limit(5)
        .select("category description status createdAt")
    ]);

    return res.json({
      success: true,
      organization,
      statistics: {
        totalReports,
        pendingReports,
        underReviewReports,
        resolvedReports
      },
      recentReports
    });

  } catch (error) {
    console.error("Organization dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load organization dashboard."
    });
  }
});

// GET ALL PRIVATE REPORTS FOR AN ORGANIZATION
router.get("/my-reports", authMiddleware, async (req, res) => {
  try {
    if (!req.user.organizationId) {
      return res.status(403).json({
        success: false,
        message: "Organization access only."
      });
    }

    const organization = await Organization.findById(
      req.user.organizationId
    );

    if (!organization) {
      return res.status(404).json({
        success: false,
        message: "Organization not found."
      });
    }

    // Prevent unapproved organizations from viewing private reports
    const accessError = checkOrganizationAccess(organization);

    if (accessError) {
      return res.status(403).json({
        success: false,
        message: accessError,
        approvalStatus: organization.approvalStatus,
        emailVerified: organization.emailVerified
      });
    }

    const reports = await ThreatReport.find({
      organizationId: organization._id
    })
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: reports.length,
      reports
    });

  } catch (error) {
    console.error("Organization reports error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch organization reports."
    });
  }
});

module.exports = router;
