
const mongoose = require("mongoose");

const learningResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      default: null
    },

    moduleType: {
      type: String,
      enum: ["simulation", "assessment"],
      required: true
    },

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
    },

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
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "LearningResult",
  learningResultSchema
);
