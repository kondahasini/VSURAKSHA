
import { useState } from "react";
import "./CyberAwareness.css";

const lessons = [
  {
    id: 1,
    title: "Phishing and Email Scams",
    icon: "🎣",
    description: "Learn how cybercriminals trick people through fake emails and messages.",
    introduction: "Phishing is a cyberattack in which criminals pretend to be trusted people or organizations to steal passwords, banking details or personal information.",
    example: "You receive an email claiming that your bank account will be blocked unless you click a link and verify your password.",
    warningSigns: [
      "Unexpected emails asking for personal information.",
      "Suspicious links and unknown attachments.",
      "Urgent messages threatening account suspension.",
      "Sender addresses that do not match the official organization."
    ],
    safety: [
      "Never share passwords or OTPs through email.",
      "Check the sender's email address carefully.",
      "Visit official websites directly instead of clicking suspicious links.",
      "Report suspicious emails."
    ],
    question: "You receive an email asking you to verify your bank password through an unfamiliar link. What should you do?",
    options: [
      "Click the link immediately.",
      "Reply with your password.",
      "Avoid the link and contact your bank through official channels.",
      "Forward the email to friends."
    ],
    correct: 2,
    explanation: "Never enter banking credentials through unfamiliar links. Contact your bank using its official website or phone number."
  },
  {
    id: 2,
    title: "Password and Account Security",
    icon: "🔐",
    description: "Protect your accounts using strong passwords and multi-factor authentication.",
    introduction: "Passwords protect your digital accounts. Weak or reused passwords make it easier for attackers to access personal information.",
    example: "If you use the same password for email and social media, a breach of one service could put both accounts at risk.",
    warningSigns: [
      "Login alerts from unknown locations.",
      "Unexpected password reset emails.",
      "Repeated failed login notifications.",
      "Accounts showing activity you did not perform."
    ],
    safety: [
      "Use long, unique passwords for every account.",
      "Use a trusted password manager.",
      "Enable multi-factor authentication (MFA).",
      "Never share passwords or OTPs."
    ],
    question: "Which is the safest way to protect your online accounts?",
    options: [
      "Use the same password everywhere.",
      "Use a unique password and enable MFA.",
      "Share passwords with friends.",
      "Use your birthday as your password."
    ],
    correct: 1,
    explanation: "Unique passwords and MFA provide additional protection if one password is exposed."
  },
  {
    id: 3,
    title: "Safe Internet Browsing",
    icon: "🌐",
    description: "Browse websites safely and recognize suspicious online activity.",
    introduction: "Safe browsing means using websites carefully, checking their authenticity and avoiding suspicious downloads or links.",
    example: "A website offers a free mobile phone but asks you to download an unknown application and provide personal details.",
    warningSigns: [
      "Unfamiliar website addresses.",
      "Unexpected download prompts.",
      "Fake shopping offers and giveaways.",
      "Websites requesting unnecessary personal information."
    ],
    safety: [
      "Check website addresses before entering information.",
      "Keep browsers and devices updated.",
      "Download applications from trusted sources.",
      "Avoid suspicious pop-ups and advertisements."
    ],
    question: "You find an unfamiliar website offering an expensive phone for free. What should you do?",
    options: [
      "Immediately provide your details.",
      "Download whatever it asks.",
      "Verify the website and offer before taking action.",
      "Share your banking information."
    ],
    correct: 2,
    explanation: "Unrealistic offers can be used to collect personal information or distribute malicious software."
  },
  {
    id: 4,
    title: "Suspicious Messages and SMS",
    icon: "📩",
    description: "Identify fake SMS messages, fraudulent links and OTP scams.",
    introduction: "Smishing is phishing carried out through SMS or text messages. Criminals may pretend to be banks, delivery services or government departments.",
    example: "You receive an SMS claiming that your parcel is on hold and asks you to pay a small fee through a link.",
    warningSigns: [
      "Messages containing unfamiliar payment links.",
      "Unexpected requests for OTPs.",
      "Threatening or urgent messages.",
      "Unknown numbers claiming to represent official services."
    ],
    safety: [
      "Do not click suspicious SMS links.",
      "Never share OTPs.",
      "Verify requests using official applications or websites.",
      "Block and report fraudulent numbers."
    ],
    question: "A caller asks you to share an OTP to receive a parcel. What should you do?",
    options: [
      "Share the OTP.",
      "Send your banking PIN.",
      "Refuse and verify through the official delivery service.",
      "Forward the OTP to another person."
    ],
    correct: 2,
    explanation: "OTPs are private authentication codes. Never share them with callers or unknown people."
  },
  {
    id: 5,
    title: "Malware and Ransomware",
    icon: "🦠",
    description: "Understand malicious software and protect your devices.",
    introduction: "Malware is software designed to damage devices, steal information or gain unauthorized access. Ransomware can lock files and demand payment.",
    example: "You install an application from an unknown website. It secretly accesses your files and steals personal information.",
    warningSigns: [
      "Unexpected device slowdowns.",
      "Unknown applications appearing.",
      "Unusual pop-ups or redirects.",
      "Files becoming inaccessible unexpectedly."
    ],
    safety: [
      "Install applications from trusted sources.",
      "Keep operating systems and software updated.",
      "Use reputable security software.",
      "Back up important files regularly."
    ],
    question: "What is a good way to reduce the impact of ransomware?",
    options: [
      "Disable all security updates.",
      "Keep regular backups of important files.",
      "Open every email attachment.",
      "Install software from unknown websites."
    ],
    correct: 1,
    explanation: "Regular, protected backups help restore important files if ransomware affects a device."
  },
  {
    id: 6,
    title: "Social Engineering",
    icon: "🎭",
    description: "Recognize psychological tricks used by cybercriminals.",
    introduction: "Social engineering involves manipulating people into revealing confidential information or performing unsafe actions.",
    example: "Someone calls pretending to be technical support and asks for your password to fix a computer problem.",
    warningSigns: [
      "People creating artificial urgency.",
      "Unexpected requests for confidential information.",
      "Callers pretending to be officials.",
      "Pressure to bypass normal security procedures."
    ],
    safety: [
      "Verify identities independently.",
      "Never share confidential credentials.",
      "Take time before responding to urgent requests.",
      "Follow your organization's security procedures."
    ],
    question: "A caller claims to be IT support and requests your password. What should you do?",
    options: [
      "Share it immediately.",
      "Ask for their personal email.",
      "Refuse and verify their identity through official channels.",
      "Send your password through SMS."
    ],
    correct: 2,
    explanation: "Legitimate support staff should not need your password. Verify unexpected requests independently."
  },
  {
    id: 7,
    title: "Social Media Safety",
    icon: "📱",
    description: "Protect personal information and privacy on social platforms.",
    introduction: "Social media platforms allow people to communicate and share information. Oversharing can expose users to identity theft, scams and impersonation.",
    example: "You publicly share your phone number, location and travel plans. Someone could misuse this information.",
    warningSigns: [
      "Unknown accounts sending suspicious links.",
      "Fake profiles impersonating people you know.",
      "Unexpected giveaway messages.",
      "Requests for private photographs or personal details."
    ],
    safety: [
      "Review your privacy settings.",
      "Avoid sharing sensitive personal information publicly.",
      "Use MFA on social media accounts.",
      "Block and report fake profiles."
    ],
    question: "An unknown social media account asks for your personal information. What should you do?",
    options: [
      "Share everything.",
      "Verify the account and avoid sharing sensitive information.",
      "Send your password.",
      "Share your OTP."
    ],
    correct: 1,
    explanation: "Unknown accounts may be fake or malicious. Protect your personal information."
  },
  {
    id: 8,
    title: "Online Banking and Payment Safety",
    icon: "💳",
    description: "Stay safe while making digital payments and using banking services.",
    introduction: "Digital payments are convenient, but fraudulent payment requests, fake QR codes and impersonation scams can cause financial loss.",
    example: "Someone says they need your UPI PIN to send you money. They are trying to trick you into authorizing a payment.",
    warningSigns: [
      "Requests to share UPI PINs or OTPs.",
      "Unknown payment collection requests.",
      "Fake customer support numbers.",
      "Unexpected payment approval notifications."
    ],
    safety: [
      "Never share your UPI PIN or OTP.",
      "Verify payment requests before approving.",
      "Use official banking applications.",
      "Check the recipient before making payments."
    ],
    question: "Someone says you must enter your UPI PIN to receive money. What should you do?",
    options: [
      "Enter your UPI PIN.",
      "Share your OTP.",
      "Reject the request and verify it.",
      "Give them your banking password."
    ],
    correct: 2,
    explanation: "A UPI PIN is used to authorize payments, not to receive money. Never share it."
  }
];

function CyberAwareness({ onBack }) {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [checked, setChecked] = useState(false);

  const progress = Math.round(
    (completed.length / lessons.length) * 100
  );

  function openLesson(lesson) {
    setSelectedLesson(lesson);
    setSelectedAnswer(null);
    setChecked(false);
  }

  function checkAnswer() {
    if (selectedAnswer === null) return;
    setChecked(true);
  }

  function completeLesson() {
    if (!completed.includes(selectedLesson.id)) {
      setCompleted(previous => [
        ...previous,
        selectedLesson.id
      ]);
    }

    setSelectedLesson(null);
    setSelectedAnswer(null);
    setChecked(false);
  }

  return (
    <section className="awareness-page">
      <div className="awareness-hero">
        <div className="awareness-badge">
          🛡️ VSURAKSHA LEARNING CENTRE
        </div>

        <h1>
          Build Your <span>Cyber Awareness</span>
        </h1>

        <p>
          Learn to identify cyber threats, protect your digital
          identity and stay safe online.
        </p>

        <div className="awareness-hero-stats">
          <div>
            <strong>08</strong>
            <span>Learning Topics</span>
          </div>
          <div>
            <strong>08</strong>
            <span>Knowledge Checks</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Free Learning</span>
          </div>
        </div>
      </div>

      {!selectedLesson ? (
        <>
          <div className="awareness-progress">
            <div>
              <div>
                <h2>Your Learning Journey</h2>
                <span>{completed.length}/{lessons.length} completed</span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p>{progress}% of learning topics completed</p>
            </div>
          </div>

          <div className="awareness-section-heading">
            <p className="section-label">EXPLORE AND LEARN</p>
            <h2>Cybersecurity Learning Topics</h2>
            <p>
              Choose a topic to understand common cyber threats
              and learn how to protect yourself.
            </p>
          </div>

          <div className="awareness-grid">
            {lessons.map((lesson, index) => (
              <article className="awareness-card" key={lesson.id}>
                <div className="awareness-card-top">
                  <span className="awareness-icon">
                    {lesson.icon}
                  </span>

                  {completed.includes(lesson.id) && (
                    <span className="completed-label">
                      ✓ Completed
                    </span>
                  )}
                </div>

                <span className="lesson-number">
                  TOPIC {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>

                <button
                  type="button"
                  className="awareness-open-btn"
                  onClick={() => openLesson(lesson)}
                >
                  {completed.includes(lesson.id)
                    ? "Review Lesson →"
                    : "Start Learning →"}
                </button>
              </article>
            ))}
          </div>

          <div className="awareness-tip">
            <span>💡</span>
            <div>
              <h3>Cyber Safety Tip</h3>
              <p>
                Think before you click. Always verify unexpected
                links, messages and requests for personal information.
              </p>
            </div>
          </div>
        </>
      ) : (
        <div className="awareness-lesson">
          <button
            type="button"
            className="awareness-back-btn"
            onClick={() => {
              setSelectedLesson(null);
              setSelectedAnswer(null);
              setChecked(false);
            }}
          >
            ← All Learning Topics
          </button>

          <div className="lesson-header">
            <span>{selectedLesson.icon}</span>
            <div>
              <p className="section-label">
                TOPIC {String(selectedLesson.id).padStart(2, "0")}
              </p>
              <h2>{selectedLesson.title}</h2>
              <p>{selectedLesson.description}</p>
            </div>
          </div>

          <article className="lesson-content-card">
            <h3>📖 Understanding the Topic</h3>
            <p>{selectedLesson.introduction}</p>
          </article>

          <article className="lesson-content-card example-card">
            <h3>⚠️ Real-World Example</h3>
            <p>{selectedLesson.example}</p>
          </article>

          <article className="lesson-content-card">
            <h3>🔎 Warning Signs to Watch For</h3>
            <ul>
              {selectedLesson.warningSigns.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="lesson-content-card">
            <h3>🛡️ How to Stay Safe</h3>
            <ul>
              {selectedLesson.safety.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="awareness-quiz">
            <p className="section-label">KNOWLEDGE CHECK</p>
            <h3>Test What You Learned</h3>
            <p>{selectedLesson.question}</p>

            <div className="awareness-options">
              {selectedLesson.options.map((option, index) => (
                <button
                  type="button"
                  key={index}
                  disabled={checked}
                  className={[
                    "awareness-option",
                    selectedAnswer === index ? "selected" : "",
                    checked && index === selectedLesson.correct
                      ? "correct"
                      : "",
                    checked &&
                    selectedAnswer === index &&
                    selectedAnswer !== selectedLesson.correct
                      ? "incorrect"
                      : ""
                  ].join(" ")}
                  onClick={() => setSelectedAnswer(index)}
                >
                  <span>{String.fromCharCode(65 + index)}</span>
                  {option}
                </button>
              ))}
            </div>

            {checked && (
              <div className={
                selectedAnswer === selectedLesson.correct
                  ? "quiz-feedback correct-feedback"
                  : "quiz-feedback incorrect-feedback"
              }>
                <strong>
                  {selectedAnswer === selectedLesson.correct
                    ? "✓ Correct answer!"
                    : "✗ Not quite. Learn from this!"}
                </strong>
                <p>{selectedLesson.explanation}</p>
              </div>
            )}

            {!checked ? (
              <button
                type="button"
                className="awareness-primary-btn"
                disabled={selectedAnswer === null}
                onClick={checkAnswer}
              >
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                className="awareness-primary-btn"
                onClick={completeLesson}
              >
                Complete Lesson →
              </button>
            )}
          </article>
        </div>
      )}

      <div className="awareness-footer">
        <p>Stay Alert. Stay Secure. Stay VSURAKSHA.</p>

        <button
          type="button"
          className="awareness-back-btn"
          onClick={onBack}
        >
          ← Back to Dashboard
        </button>
      </div>
    </section>
  );
}

export default CyberAwareness;
