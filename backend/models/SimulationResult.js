
const mongoose = require("mongoose");

const simulationResultSchema = new mongoose.Schema(
  {
    // User who completed the simulation
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    // Organization ID (null for normal users)
    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      default: null
    },

    // Simulation identification
    simulationId: {
      type: String,
      required: true
    },

    simulationTitle: {
      type: String,
      required: true
    },

    // User's submitted answers
    answers: [
      {
        questionId: {
          type: String,
          required: true
        },

        selectedOption: {
          type: Number,
          required: true
        },

        isCorrect: {
          type: Boolean,
          required: true
        }
      }
    ],

    // Final result calculated by backend
    score: {
      type: Number,
      required: true,
      min: 0
    },

    totalQuestions: {
      type: Number,
      required: true,
      min: 1
    },

    percentage: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    }
  },
  {
    timestamps: true
  }
);

// Quickly find a user's simulation history
simulationResultSchema.index({ userId: 1, createdAt: -1 });

// Find results belonging to an organization
simulationResultSchema.index({ organizationId: 1, createdAt: -1 });

const SimulationResult = mongoose.model(
  "SimulationResult",
  simulationResultSchema
);

module.exports = SimulationResult;
