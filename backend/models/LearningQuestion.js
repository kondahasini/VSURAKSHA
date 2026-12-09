
const mongoose = require("mongoose");

const learningQuestionSchema = new mongoose.Schema(
  {
    moduleType: {
      type: String,
      enum: ["simulation", "assessment"],
      required: true
    },

    question: {
      type: String,
      required: true
    },

    options: {
      type: [String],
      required: true
    },

    correctOption: {
      type: Number,
      required: true
    },

    explanation: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "LearningQuestion",
  learningQuestionSchema
);
