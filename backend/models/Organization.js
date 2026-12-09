
const mongoose = require("mongoose");

const organizationSchema = new mongoose.Schema(
  {
    organizationName: {
      type: String,
      required: true,
      trim: true
    },

    officialEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true
    },

    emailDomain: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    contactPerson: {
      type: String,
      required: true,
      trim: true
    },

    phone: {
      type: String,
      trim: true,
      default: ""
    },

    businessType: {
      type: String,
      required: true,
      trim: true
    },

    // EMAIL VERIFICATION
    emailVerified: {
      type: Boolean,
      default: false
    },

    emailOtpHash: {
      type: String,
      default: null
    },

    emailOtpExpires: {
      type: Date,
      default: null
    },

    emailOtpAttempts: {
      type: Number,
      default: 0
    },

    // ADMIN APPROVAL
    approvalStatus: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    },

    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    approvedAt: {
      type: Date,
      default: null
    },

    rejectionReason: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Organization = mongoose.model(
  "Organization",
  organizationSchema
);

module.exports = Organization;
