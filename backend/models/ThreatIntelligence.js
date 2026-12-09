
const mongoose = require("mongoose");

const threatIntelligenceSchema = new mongoose.Schema(
  {
    // Link to the original private report for authorized review.
    // Never return this field in public API responses.
    sourceReport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ThreatReport",
      required: true,
      unique: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    // Sanitized information only
    threatTitle: {
      type: String,
      required: true,
      trim: true
    },

    sanitizedDescription: {
      type: String,
      required: true,
      trim: true
    },

    recommendedAction: {
      type: String,
      required: true,
      trim: true
    },

    verificationStatus: {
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

    published: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const ThreatIntelligence = mongoose.model(
  "ThreatIntelligence",
  threatIntelligenceSchema
);

module.exports = ThreatIntelligence;
