
const express = require("express");
const mongoose = require("mongoose");
const authMiddleware = require("../middleware/authMiddleware");

const LearningResult = require("../models/LearningResult");
const LearningQuestion = require("../models/LearningQuestion");

const router = express.Router();

// ==========================================
// 1. GET SIMULATION OR ASSESSMENT QUESTIONS
// ==========================================

router.get("/questions/:moduleType", authMiddleware, async (req, res) => {
  try {
    const { moduleType } = req.params;

    if (!["simulation", "assessment"].includes(moduleType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid module type."
      });
    }

    const questions = await LearningQuestion.find({
      moduleType
    })
      .select("question options moduleType")
      .lean();

    res.json({
      success: true,
      questions
    });

  } catch (error) {
    console.error("Fetch questions error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load questions."
    });
  }
});

// ==========================================
// 2. SUBMIT ANSWERS AND CALCULATE SCORE
// ==========================================

router.post("/submit", authMiddleware, async (req, res) => {
  try {
    const { moduleType, answers } = req.body;

    if (
      !["simulation", "assessment"].includes(moduleType) ||
      !Array.isArray(answers) ||
      answers.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid submission."
      });
    }

    // Load questions from MongoDB.
    const questions = await LearningQuestion.find({
      moduleType
    });

    if (questions.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No questions available."
      });
    }

    // Check that all questions are answered.
    if (answers.length !== questions.length) {
      return res.status(400).json({
        success: false,
        message: "Please answer all questions."
      });
    }

    const questionMap = new Map(
      questions.map(question => [
        question._id.toString(),
        question
      ])
    );

    const submittedIds = new Set();

    let score = 0;

    const checkedAnswers = [];

    // Verify each submitted answer on the server.
    for (const answer of answers) {

      const questionId = String(
        answer.questionId || ""
      );

      const selectedOption = answer.selectedOption;

      if (!mongoose.Types.ObjectId.isValid(questionId)) {
        return res.status(400).json({
          success: false,
          message: "Invalid question ID."
        });
      }

      const question = questionMap.get(questionId);

      if (
        !question ||
        submittedIds.has(questionId) ||
        !Number.isInteger(selectedOption) ||
        selectedOption < 0 ||
        selectedOption >= question.options.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid or duplicate answer."
        });
      }

      submittedIds.add(questionId);

      const isCorrect =
        selectedOption === question.correctOption;

      if (isCorrect) {
        score++;
      }

      checkedAnswers.push({
        questionId,
        selectedOption,
        isCorrect
      });
    }

    // Confirm no question was skipped.
    if (submittedIds.size !== questions.length) {
      return res.status(400).json({
        success: false,
        message: "Some questions were not answered."
      });
    }

    const totalQuestions = questions.length;

    const percentage = Math.round(
      (score / totalQuestions) * 100
    );

    // Save result in MongoDB.
    const result = await LearningResult.create({
      userId: req.user.id,
      organizationId: req.user.organizationId || null,
      moduleType,
      score,
      totalQuestions,
      percentage,
      answers: checkedAnswers
    });

    // Prepare answer review.
    const review = questions.map(question => {

      const submittedAnswer = checkedAnswers.find(
        answer =>
          answer.questionId === question._id.toString()
      );

      return {
        questionId: question._id,
        question: question.question,
        options: question.options,
        selectedOption: submittedAnswer.selectedOption,
        correctOption: question.correctOption,
        isCorrect: submittedAnswer.isCorrect,
        explanation: question.explanation
      };
    });

    res.status(201).json({
      success: true,
      message: "Result calculated and saved successfully.",
      result: {
        id: result._id,
        moduleType,
        score,
        totalQuestions,
        percentage
      },
      review
    });

  } catch (error) {
    console.error("Submit learning result error:", error);

    res.status(500).json({
      success: false,
      message: "Could not submit learning result."
    });
  }
});

// ==========================================
// 3. GET LOGGED-IN USER'S RESULTS
// ==========================================

router.get("/my-results", authMiddleware, async (req, res) => {
  try {
    const results = await LearningResult.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      results
    });

  } catch (error) {
    console.error("Get learning results error:", error);

    res.status(500).json({
      success: false,
      message: "Could not retrieve learning results."
    });
  }
});

module.exports = router;
