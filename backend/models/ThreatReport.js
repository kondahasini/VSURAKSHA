
const mongoose = require("mongoose");

const threatReportSchema = new mongoose.Schema(
  {
    // Person who submitted the report
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Organization associated with the report.
    // Normal users will have organizationId = null.
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      default: null
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    suspiciousContent: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    status: {
      type: String,
      enum: ["Pending", "Under Review", "Resolved", "Rejected"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

const ThreatReport = mongoose.model(
  "ThreatReport",
  threatReportSchema
);

module.exports = ThreatReport;
