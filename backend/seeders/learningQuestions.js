
const mongoose = require("mongoose");
require("dotenv").config();

const LearningQuestion = require("../models/LearningQuestion");

const questions = [
  // SECURITY SIMULATIONS
  {
    moduleType: "simulation",
    question: "You receive an email claiming your bank account will be blocked unless you click a link. What should you do?",
    options: [
      "Click the link immediately",
      "Reply with your banking details",
      "Avoid the link and verify through the bank's official website",
      "Forward the email to friends"
    ],
    correctOption: 2,
    explanation: "Urgent messages asking you to click links may be phishing attempts. Verify through official channels."
  },
  {
    moduleType: "simulation",
    question: "A stranger calls claiming to be IT support and asks for your password. What should you do?",
    options: [
      "Share your password",
      "Ask for their identity and verify through official IT support",
      "Send your password by email",
      "Ignore all security policies"
    ],
    correctOption: 1,
    explanation: "Legitimate IT staff should not ask you to reveal your password."
  },
  {
    moduleType: "simulation",
    question: "You find an unknown USB drive outside your office. What should you do?",
    options: [
      "Plug it into your computer",
      "Give it to a friend",
      "Report it to your IT or security team",
      "Copy its files"
    ],
    correctOption: 2,
    explanation: "Unknown USB devices may contain malicious software."
  },
  {
    moduleType: "simulation",
    question: "A pop-up says your computer is infected and asks you to install software. What should you do?",
    options: [
      "Install the software",
      "Click every button",
      "Close the pop-up safely and contact IT if needed",
      "Enter your personal details"
    ],
    correctOption: 2,
    explanation: "Fake security alerts can trick users into installing malware."
  },
  {
    moduleType: "simulation",
    question: "You receive a login alert for an account you did not access. What should you do?",
    options: [
      "Ignore it",
      "Change your password using the official website and review account activity",
      "Share the alert online",
      "Disable account security"
    ],
    correctOption: 1,
    explanation: "An unexpected login alert may indicate unauthorized access."
  },
  {
    moduleType: "simulation",
    question: "A colleague asks you to send confidential company files to a personal email account. What should you do?",
    options: [
      "Send everything",
      "Upload files to a public website",
      "Follow company data-sharing policies and verify authorization",
      "Share your account password"
    ],
    correctOption: 2,
    explanation: "Confidential information should only be shared through approved channels."
  },
  {
    moduleType: "simulation",
    question: "You are using public Wi-Fi and need to access sensitive company information. What is safest?",
    options: [
      "Use any available network",
      "Use an approved secure connection such as your organization's VPN",
      "Disable device security",
      "Share your hotspot password publicly"
    ],
    correctOption: 1,
    explanation: "An approved secure connection helps protect sensitive information on public networks."
  },
  {
    moduleType: "simulation",
    question: "A message from an unknown person contains an unexpected attachment. What should you do?",
    options: [
      "Open it immediately",
      "Download and run it",
      "Verify the sender and report suspicious attachments",
      "Forward it to everyone"
    ],
    correctOption: 2,
    explanation: "Unexpected attachments may contain malware."
  },
  {
    moduleType: "simulation",
    question: "You accidentally entered your password on a suspicious website. What should you do first?",
    options: [
      "Do nothing",
      "Change the password through the official website and report the incident",
      "Send the password to your friends",
      "Delete your browser"
    ],
    correctOption: 1,
    explanation: "Changing the compromised password and reporting the incident can reduce further risk."
  },
  {
    moduleType: "simulation",
    question: "Someone asks you to approve an MFA login request that you did not initiate. What should you do?",
    options: [
      "Approve it",
      "Approve it several times",
      "Deny the request and report it",
      "Disable MFA"
    ],
    correctOption: 2,
    explanation: "Unexpected MFA requests may indicate an attempted account compromise."
  },

  // SECURITY ASSESSMENTS
  {
    moduleType: "assessment",
    question: "What does cybersecurity primarily protect?",
    options: [
      "Only computer screens",
      "Systems, networks and data",
      "Only printers",
      "Only websites"
    ],
    correctOption: 1,
    explanation: "Cybersecurity protects digital systems, networks and information."
  },
  {
    moduleType: "assessment",
    question: "What is the main purpose of a firewall?",
    options: [
      "Increase screen brightness",
      "Monitor and control network traffic",
      "Create documents",
      "Store photographs"
    ],
    correctOption: 1,
    explanation: "Firewalls help control incoming and outgoing network traffic."
  },
  {
    moduleType: "assessment",
    question: "Which password is generally strongest?",
    options: [
      "123456",
      "password",
      "Your name",
      "A long, unique passphrase"
    ],
    correctOption: 3,
    explanation: "Long, unique passwords or passphrases are harder to guess."
  },
  {
    moduleType: "assessment",
    question: "What does MFA stand for?",
    options: [
      "Multi-Factor Authentication",
      "Main File Access",
      "Multiple Firewall Application",
      "Manual File Approval"
    ],
    correctOption: 0,
    explanation: "MFA uses multiple verification factors to protect accounts."
  },
  {
    moduleType: "assessment",
    question: "What is phishing?",
    options: [
      "A method of backing up files",
      "A fraudulent attempt to steal sensitive information",
      "A computer repair process",
      "A network speed test"
    ],
    correctOption: 1,
    explanation: "Phishing uses deceptive messages or websites to steal information."
  },
  {
    moduleType: "assessment",
    question: "Why are software updates important?",
    options: [
      "They only change wallpapers",
      "They can fix security vulnerabilities",
      "They remove all user accounts",
      "They disable security"
    ],
    correctOption: 1,
    explanation: "Updates often include important security fixes."
  },
  {
    moduleType: "assessment",
    question: "What is encryption?",
    options: [
      "Deleting information",
      "Converting information into a protected form",
      "Sharing passwords",
      "Formatting a computer"
    ],
    correctOption: 1,
    explanation: "Encryption transforms data so unauthorized people cannot easily read it."
  },
  {
    moduleType: "assessment",
    question: "What is malware?",
    options: [
      "A type of computer hardware",
      "Malicious software designed to cause harm",
      "A secure password",
      "A backup application"
    ],
    correctOption: 1,
    explanation: "Malware is software designed to disrupt, damage or gain unauthorized access to systems."
  },
  {
    moduleType: "assessment",
    question: "What is the principle of least privilege?",
    options: [
      "Give everyone administrator access",
      "Give users only the access they need",
      "Share all company files",
      "Disable user authentication"
    ],
    correctOption: 1,
    explanation: "Least privilege limits access to only what is necessary for a user's role."
  },
  {
    moduleType: "assessment",
    question: "What should you do before sharing sensitive information?",
    options: [
      "Verify the recipient and authorization",
      "Post it publicly",
      "Send it to unknown people",
      "Disable encryption"
    ],
    correctOption: 0,
    explanation: "Always verify the recipient and their authorization before sharing sensitive information."
  }
];

async function seedQuestions() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from your .env file.");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    await LearningQuestion.deleteMany({
      moduleType: { $in: ["simulation", "assessment"] }
    });

    await LearningQuestion.insertMany(questions);

    console.log("Successfully added 20 learning questions!");
    console.log("10 Simulation questions");
    console.log("10 Assessment questions");

  } catch (error) {
    console.error("Error adding questions:", error.message);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seedQuestions();
