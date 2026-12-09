
const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const SimulationResult = require("../models/SimulationResult");

const router = express.Router();

// ==========================================
// SECURITY SIMULATION QUESTIONS
// Correct answers are stored ONLY on backend
// ==========================================

const simulations = {
  "phishing-email": {
    id: "phishing-email",
    title: "Suspicious Bank Email",
    description: "Identify phishing signs in a suspicious bank email.",
    scenario:
      "You receive an email claiming to be from your bank. It says your account will be blocked unless you click a link and verify your password immediately.",
    questions: [
      {
        questionId: "q1",
        question: "What should you do first?",
        options: [
          "Click the link immediately",
          "Verify the email through the bank's official website or app",
          "Reply with your password",
          "Forward the email to friends"
        ],
        correctAnswer: 1,
        explanation:
          "Always verify suspicious messages using the bank's official website or app."
      },
      {
        questionId: "q2",
        question: "Which is a warning sign in this email?",
        options: [
          "Urgent threats about account closure",
          "A familiar bank logo",
          "A normal greeting",
          "A regular account statement"
        ],
        correctAnswer: 0,
        explanation:
          "Phishing messages often use urgency and threats to pressure victims."
      },
      {
        questionId: "q3",
        question: "Should you share your banking password through an email link?",
        options: [
          "Yes, if the email looks official",
          "Yes, if the message is urgent",
          "No, never share your password through such links",
          "Only when requested by an unknown sender"
        ],
        correctAnswer: 2,
        explanation:
          "Never disclose your password through suspicious email links."
      },
      {
        questionId: "q4",
        question: "What should you do with a confirmed phishing email?",
        options: [
          "Delete or report it using the appropriate channel",
          "Click every link to investigate",
          "Send your personal information",
          "Ignore all security warnings"
        ],
        correctAnswer: 0,
        explanation:
          "Report phishing messages through your email provider or organization's security team."
      },
      {
        questionId: "q5",
        question: "How can you safely access your bank account?",
        options: [
          "Use the link in the suspicious email",
          "Use the bank's official app or manually enter its official website",
          "Use a link sent by an unknown person",
          "Share your login details with the sender"
        ],
        correctAnswer: 1,
        explanation:
          "Use trusted official channels rather than links in suspicious messages."
      }
    ]
  }
};

// ==========================================
// 1. GET AVAILABLE SIMULATIONS
// ==========================================

router.get("/", authMiddleware, (req, res) => {
  try {
    const data = Object.values(simulations).map((simulation) => ({
      id: simulation.id,
      title: simulation.title,
      description: simulation.description
    }));

    res.json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load simulations."
    });
  }
});

// ==========================================
// 2. GET ONE SIMULATION
// Correct answers are NOT sent
// ==========================================

router.get("/my-results", authMiddleware, async (req, res) => {
  try {
    const results = await SimulationResult.find({
      userId: req.user.id
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error("Simulation history error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load simulation history."
    });
  }
});

// ==========================================
// GET SIMULATION QUESTIONS
// ==========================================

router.get("/:simulationId", authMiddleware, (req, res) => {
  try {
    const simulation = simulations[req.params.simulationId];

    if (!simulation) {
      return res.status(404).json({
        success: false,
        message: "Simulation not found."
      });
    }

    const questions = simulation.questions.map((item) => ({
      questionId: item.questionId,
      question: item.question,
      options: item.options
    }));

    res.json({
      success: true,
      data: {
        id: simulation.id,
        title: simulation.title,
        description: simulation.description,
        scenario: simulation.scenario,
        questions
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to load simulation."
    });
  }
});

// ==========================================
// 3. SUBMIT SIMULATION AND SAVE RESULT
// Backend calculates the score
// ==========================================

router.post("/:simulationId/submit", authMiddleware, async (req, res) => {
  try {
    const simulation = simulations[req.params.simulationId];

    if (!simulation) {
      return res.status(404).json({
        success: false,
        message: "Simulation not found."
      });
    }

    const { answers } = req.body;

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Please submit your answers."
      });
    }

    const questions = simulation.questions;

    if (answers.length !== questions.length) {
      return res.status(400).json({
        success: false,
        message: "Please answer all simulation questions."
      });
    }

    const submittedIds = answers.map((answer) => answer.questionId);

    if (
      submittedIds.some((id) => typeof id !== "string") ||
      new Set(submittedIds).size !== questions.length ||
      questions.some((question) => !submittedIds.includes(question.questionId))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or duplicate question answers."
      });
    }

    let score = 0;

    const savedAnswers = [];
    const review = [];

    for (const question of questions) {
      const submittedAnswer = answers.find(
        (answer) => answer.questionId === question.questionId
      );

      const selectedOption = submittedAnswer.selectedOption;

      if (
        !Number.isInteger(selectedOption) ||
        selectedOption < 0 ||
        selectedOption >= question.options.length
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid answer option."
        });
      }

      const isCorrect = selectedOption === question.correctAnswer;

      if (isCorrect) {
        score++;
      }

      savedAnswers.push({
        questionId: question.questionId,
        selectedOption,
        isCorrect
      });

      review.push({
        questionId: question.questionId,
        selectedOption,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation
      });
    }

    const totalQuestions = questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);

    const result = await SimulationResult.create({
      userId: req.user.id,
      organizationId: req.user.organizationId,
      simulationId: simulation.id,
      simulationTitle: simulation.title,
      answers: savedAnswers,
      score,
      totalQuestions,
      percentage
    });

    res.status(201).json({
      success: true,
      message: "Simulation completed and result saved successfully.",
      result: {
        id: result._id,
        simulationTitle: result.simulationTitle,
        score,
        totalQuestions,
        percentage,
        completedAt: result.createdAt
      },
      review
    });
  } catch (error) {
    console.error("Simulation submission error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to submit simulation result."
    });
  }
});

module.exports = router;
