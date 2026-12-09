
import { useEffect, useState } from "react";
import "./App.css";

import ThreatReport from "./ThreatReport";
import EnterpriseWorkspace from "./EnterpriseWorkspace";
import OrganizationRegistration from "./OrganizationRegistration";
import AdminDashboard from "./AdminDashboard";
import LearningModule from "./LearningModule";
import GlobalThreatIntelligence from "./GlobalThreatIntelligence";

import "./OrganizationRegistration.css";
import "./AdminDashboard.css";

const API_URL = "http://localhost:5000/api";

// ==========================================
// MODULE INFORMATION
// ==========================================

const moduleInfo = {
  ai: {
    title: "AI Analysis",
    icon: "🤖",
    description: "AI-assisted cybersecurity threat analysis.",
    features: [
      "Analyze suspicious URLs and messages.",
      "Identify phishing patterns and suspicious activities.",
      "Generate threat risk assessments.",
      "Review AI-generated threat analysis."
    ]
  },

  verification: {
    title: "Human Verification",
    icon: "🛡️",
    description: "Expert verification of reported threats.",
    features: [
      "Review submitted threat reports.",
      "Verify suspicious activities.",
      "Identify genuine threats and false positives.",
      "Record verification decisions."
    ]
  },

  awareness: {
    title: "Cyber Awareness",
    icon: "📚",
    description: "Improve your knowledge of cybersecurity and online safety.",
    features: [
      "Learn about phishing and online scams.",
      "Understand password and account security.",
      "Explore safe internet practices.",
      "Learn how to identify suspicious messages."
    ]
  },

  simulations: {
    title: "Security Simulations",
    icon: "🎯",
    description: "Practice identifying cyber threats safely.",
    features: [
      "Phishing awareness exercises.",
      "Suspicious message identification.",
      "Cybersecurity scenario-based learning.",
      "Track training progress."
    ]
  },

  assessments: {
    title: "Security Assessments",
    icon: "📊",
    description: "Evaluate cybersecurity knowledge and security practices.",
    features: [
      "Cybersecurity knowledge assessments.",
      "Security awareness questionnaires.",
      "Identify security knowledge gaps.",
      "Receive improvement recommendations."
    ]
  }
};

// ==========================================
// HOMEPAGE MODULES
// ==========================================

const features = [
  {
    icon: "🔍",
    title: "Threat Reporting",
    description: "Report suspicious links, messages, emails and cyber threats.",
    tab: "report"
  },
  {
    icon: "🤖",
    title: "AI Analysis",
    description: "Identify suspicious patterns using AI-assisted analysis.",
    tab: "ai"
  },
  {
    icon: "🛡️",
    title: "Human Verification",
    description: "Verify reported threats through expert review.",
    tab: "verification"
  },
  {
    icon: "📚",
    title: "Cyber Awareness",
    description: "Learn cybersecurity through tutorials.",
    tab: "awareness"
  },
  {
    icon: "🎯",
    title: "Security Simulations",
    description: "Improve security awareness through simulations.",
    tab: "simulations"
  },
  {
    icon: "🏢",
    title: "Enterprise Workspace",
    description: "Private workspaces for organizations.",
    tab: "enterprise"
  },
  {
    icon: "📊",
    title: "Security Assessments",
    description: "Evaluate defensive capabilities and identify improvements.",
    tab: "assessments"
  },
  {
    icon: "🌍",
    title: "Global Threat Intelligence",
    description: "Explore verified and anonymized cyber threats shared across organizations.",
    tab: "global-intelligence"
  }
];

// ==========================================
// CYBER AWARENESS LEARNING CENTRE
// ==========================================

const awarenessLessons = [
  {
    id: 1,
    title: "Phishing and Email Scams",
    icon: "🎣",
    description: "Recognize fake emails, links and messages designed to steal information.",
    introduction: "Phishing is when criminals pretend to be a trusted person or organization to trick you into sharing passwords, banking details or other private information.",
    example: "You receive an email claiming your bank account will be blocked unless you click a link and verify your password.",
    warningSigns: ["Unexpected requests for personal information.", "Urgent messages threatening account suspension.", "Unknown links or attachments.", "Sender addresses that do not match the official organization."],
    safety: ["Never share passwords or OTPs through email.", "Check the sender's email address carefully.", "Visit official websites directly instead of clicking suspicious links.", "Report suspicious emails."],
    question: "You receive an email asking you to verify your bank password through an unfamiliar link. What should you do?",
    options: ["Click the link immediately.", "Reply with your password.", "Avoid the link and contact your bank through official channels.", "Forward the email to friends."],
    correct: 2,
    explanation: "Never enter banking credentials through unfamiliar links. Contact your bank using its official website or phone number."
  },
  {
    id: 2,
    title: "Password and Account Security",
    icon: "🔐",
    description: "Protect your accounts with strong passwords and multi-factor authentication.",
    introduction: "Passwords protect your digital accounts. Weak or reused passwords make it easier for attackers to access personal information.",
    example: "If you use the same password for email and social media, a breach of one service could put both accounts at risk.",
    warningSigns: ["Login alerts from unknown locations.", "Unexpected password reset emails.", "Repeated failed login notifications.", "Account activity you did not perform."],
    safety: ["Use long, unique passwords for every account.", "Use a trusted password manager.", "Enable multi-factor authentication (MFA).", "Never share passwords or OTPs."],
    question: "Which is the safest way to protect your online accounts?",
    options: ["Use the same password everywhere.", "Use a unique password and enable MFA.", "Share passwords with friends.", "Use your birthday as your password."],
    correct: 1,
    explanation: "Unique passwords and MFA provide additional protection if one password is exposed."
  },
  {
    id: 3,
    title: "Safe Internet Browsing",
    icon: "🌐",
    description: "Browse websites safely and recognize suspicious online activity.",
    introduction: "Safe browsing means checking website authenticity and avoiding suspicious downloads, links and requests for information.",
    example: "A website offers a free mobile phone but asks you to download an unknown application and provide personal details.",
    warningSigns: ["Unfamiliar website addresses.", "Unexpected download prompts.", "Fake shopping offers and giveaways.", "Websites requesting unnecessary personal information."],
    safety: ["Check website addresses before entering information.", "Keep browsers and devices updated.", "Download applications from trusted sources.", "Avoid suspicious pop-ups."],
    question: "You find an unfamiliar website offering an expensive phone for free. What should you do?",
    options: ["Immediately provide your details.", "Download whatever it asks.", "Verify the website and offer before taking action.", "Share your banking information."],
    correct: 2,
    explanation: "Unrealistic offers can be used to collect personal information or distribute malicious software."
  },
  {
    id: 4,
    title: "Suspicious Messages and SMS",
    icon: "📩",
    description: "Identify fake SMS messages, fraudulent links and OTP scams.",
    introduction: "Smishing is phishing carried out through SMS or text messages. Criminals may pretend to be banks, delivery services or government departments.",
    example: "You receive an SMS claiming your parcel is on hold and asking you to pay a small fee through a link.",
    warningSigns: ["Messages containing unfamiliar payment links.", "Unexpected requests for OTPs.", "Threatening or urgent messages.", "Unknown numbers claiming to represent official services."],
    safety: ["Do not click suspicious SMS links.", "Never share OTPs.", "Verify requests using official applications or websites.", "Block and report fraudulent numbers."],
    question: "A caller asks you to share an OTP to receive a parcel. What should you do?",
    options: ["Share the OTP.", "Send your banking PIN.", "Refuse and verify through the official delivery service.", "Forward the OTP to another person."],
    correct: 2,
    explanation: "OTPs are private authentication codes. Never share them with callers or unknown people."
  },
  {
    id: 5,
    title: "Malware and Ransomware",
    icon: "🦠",
    description: "Understand malicious software and protect your devices and files.",
    introduction: "Malware is software designed to damage devices, steal information or gain unauthorized access. Ransomware can lock files and demand payment.",
    example: "You install an application from an unknown website. It secretly accesses your files and steals personal information.",
    warningSigns: ["Unexpected device slowdowns.", "Unknown applications appearing.", "Unusual pop-ups or redirects.", "Files becoming inaccessible unexpectedly."],
    safety: ["Install applications from trusted sources.", "Keep operating systems and software updated.", "Use reputable security software.", "Back up important files regularly."],
    question: "What is a good way to reduce the impact of ransomware?",
    options: ["Disable all security updates.", "Keep regular backups of important files.", "Open every email attachment.", "Install software from unknown websites."],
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
    warningSigns: ["People creating artificial urgency.", "Unexpected requests for confidential information.", "Callers pretending to be officials.", "Pressure to bypass normal security procedures."],
    safety: ["Verify identities independently.", "Never share confidential credentials.", "Take time before responding to urgent requests.", "Follow your organization's security procedures."],
    question: "A caller claims to be IT support and requests your password. What should you do?",
    options: ["Share it immediately.", "Ask for their personal email.", "Refuse and verify their identity through official channels.", "Send your password through SMS."],
    correct: 2,
    explanation: "Legitimate support staff should not need your password. Verify unexpected requests independently."
  },
  {
    id: 7,
    title: "Social Media Safety",
    icon: "📱",
    description: "Protect personal information and privacy on social platforms.",
    introduction: "Oversharing on social media can expose users to identity theft, scams and impersonation.",
    example: "You publicly share your phone number, location and travel plans. Someone could misuse this information.",
    warningSigns: ["Unknown accounts sending suspicious links.", "Fake profiles impersonating people you know.", "Unexpected giveaway messages.", "Requests for private photographs or personal details."],
    safety: ["Review your privacy settings.", "Avoid sharing sensitive personal information publicly.", "Use MFA on social media accounts.", "Block and report fake profiles."],
    question: "An unknown social media account asks for your personal information. What should you do?",
    options: ["Share everything.", "Verify the account and avoid sharing sensitive information.", "Send your password.", "Share your OTP."],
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
    warningSigns: ["Requests to share UPI PINs or OTPs.", "Unknown payment collection requests.", "Fake customer support numbers.", "Unexpected payment approval notifications."],
    safety: ["Never share your UPI PIN or OTP.", "Verify payment requests before approving.", "Use official banking applications.", "Check the recipient before making payments."],
    question: "Someone says you must enter your UPI PIN to receive money. What should you do?",
    options: ["Enter your UPI PIN.", "Share your OTP.", "Reject the request and verify it.", "Give them your banking password."],
    correct: 2,
    explanation: "A UPI PIN is used to authorize payments, not to receive money. Never share it."
  }
];

// ==========================================
// CYBER AWARENESS COMPONENT
// ==========================================

function CyberAwareness({ onBack }) {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [checked, setChecked] = useState(false);

  const progress = Math.round(
    (completed.length / awarenessLessons.length) * 100
  );

  function openLesson(lesson) {
    setSelectedLesson(lesson);
    setSelectedAnswer(null);
    setChecked(false);
  }

  function completeLesson() {
    if (!completed.includes(selectedLesson.id)) {
      setCompleted(previous => [...previous, selectedLesson.id]);
    }
    setSelectedLesson(null);
    setSelectedAnswer(null);
    setChecked(false);
  }

  return (
    <section className="community-section module-page awareness-page">
      <style>{`
        .awareness-page { max-width: 1200px; margin: 25px auto; }
        .awareness-hero { text-align:center; padding:48px 22px; border:1px solid #29445f; border-radius:18px; background:linear-gradient(135deg,#102943,#0b192c); margin-bottom:28px; }
        .awareness-badge { color:#43d9f5; font-size:12px; font-weight:800; letter-spacing:2px; }
        .awareness-hero h1 { font-size:clamp(30px,5vw,46px); margin:18px 0 12px; }
        .awareness-hero h1 span { color:#42d9f5; }
        .awareness-hero p { color:#b7c9dc; max-width:680px; margin:0 auto; line-height:1.8; }
        .awareness-stats { display:flex; justify-content:center; flex-wrap:wrap; gap:48px; margin-top:28px; }
        .awareness-stats div { display:flex; flex-direction:column; gap:5px; }
        .awareness-stats strong { color:#43d9f5; font-size:25px; }
        .awareness-stats span { color:#b7c9dc; font-size:13px; }
        .awareness-progress { background:#102139; border:1px solid #29445f; border-radius:14px; padding:22px; margin-bottom:32px; }
        .awareness-progress-head { display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px; }
        .awareness-progress-head span,.awareness-progress small { color:#b7c9dc; }
        .awareness-progress-track { height:9px; background:#263c56; border-radius:20px; overflow:hidden; margin:15px 0 9px; }
        .awareness-progress-fill { height:100%; background:linear-gradient(90deg,#16b9df,#55e7d4); transition:width .25s; }
        .awareness-heading { margin:25px 0; }
        .awareness-heading h2 { margin:8px 0; }
        .awareness-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; }
        .awareness-card { background:#11243c; border:1px solid #2a405b; border-radius:14px; padding:22px; display:flex; flex-direction:column; min-height:245px; }
        .awareness-card:hover { border-color:#42d9f5; }
        .awareness-card-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
        .awareness-icon { font-size:34px; }
        .awareness-done { color:#55e7b0; font-size:12px; font-weight:bold; }
        .awareness-number { color:#42d9f5; font-size:11px; font-weight:bold; letter-spacing:1px; }
        .awareness-card h3 { margin:10px 0; }
        .awareness-card p { color:#b7c9dc; line-height:1.65; font-size:14px; flex:1; }
        .awareness-open { border:0; border-radius:8px; padding:12px 15px; background:linear-gradient(90deg,#12b8df,#35cbdc); color:#071827; font-weight:800; cursor:pointer; }
        .awareness-tip { display:flex; gap:15px; padding:20px; margin-top:28px; border:1px solid #31516c; border-radius:12px; background:#10283b; }
        .awareness-tip span { font-size:27px; }
        .awareness-tip p { color:#b7c9dc; line-height:1.7; margin-bottom:0; }
        .awareness-lesson { max-width:900px; margin:0 auto; }
        .awareness-back { background:transparent; border:1px solid #34738d; color:#48d7f2; padding:10px 15px; border-radius:8px; cursor:pointer; margin-bottom:20px; }
        .awareness-lesson-head { display:flex; align-items:center; gap:18px; margin:15px 0 25px; }
        .awareness-lesson-head > span { font-size:45px; }
        .awareness-lesson-head h2 { margin:6px 0; }
        .awareness-lesson-head p:last-child { color:#b7c9dc; }
        .awareness-content-card,.awareness-quiz { padding:22px; background:#11243c; border:1px solid #2a405b; border-radius:13px; margin-bottom:17px; }
        .awareness-content-card h3,.awareness-quiz h3 { color:#46d9f5; margin-top:0; }
        .awareness-content-card p,.awareness-content-card li,.awareness-quiz-question { color:#c1d0df; line-height:1.8; }
        .awareness-content-card li { margin-bottom:7px; }
        .awareness-example { background:#29253a; border-color:#69548b; }
        .awareness-example h3 { color:#d6b4ff; }
        .awareness-options { display:grid; gap:10px; margin-top:18px; }
        .awareness-option { display:flex; gap:11px; align-items:center; text-align:left; padding:13px; border:1px solid #344c67; border-radius:9px; background:#0d1c30; color:#eaf4ff; cursor:pointer; }
        .awareness-option:disabled { cursor:default; opacity:1; }
        .awareness-option > span { display:grid; place-items:center; min-width:27px; height:27px; border-radius:50%; background:#1b3b57; color:#4bdaf4; font-weight:bold; }
        .awareness-option.selected { border-color:#42d9f5; background:#15364c; }
        .awareness-option.correct { border-color:#36d69c; background:#123b34; }
        .awareness-option.incorrect { border-color:#ff7777; background:#44252e; }
        .awareness-feedback { padding:15px; margin-top:17px; border-radius:9px; line-height:1.7; }
        .awareness-feedback p { margin-bottom:0; color:#e0eaf2; }
        .awareness-feedback.good { background:#123b34; border:1px solid #36d69c; }
        .awareness-feedback.bad { background:#44252e; border:1px solid #ff7777; }
        .awareness-footer { text-align:center; margin-top:35px; padding-top:22px; border-top:1px solid #293e57; }
        .awareness-footer p { color:#b7c9dc; }
        @media(max-width:850px) { .awareness-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
        @media(max-width:560px) { .awareness-grid { grid-template-columns:1fr; } .awareness-stats { gap:22px; } .awareness-lesson-head { align-items:flex-start; } .awareness-hero { padding:35px 15px; } }
      `}</style>

      {!selectedLesson ? (
        <>
          <div className="awareness-hero">
            <div className="awareness-badge">🛡️ VSURAKSHA LEARNING CENTRE</div>
            <h1>Build Your <span>Cyber Awareness</span></h1>
            <p>Learn to identify cyber threats, protect your digital identity and stay safe online. These lessons are free and open to everyone.</p>
            <div className="awareness-stats">
              <div><strong>08</strong><span>Learning Topics</span></div>
              <div><strong>08</strong><span>Knowledge Checks</span></div>
              <div><strong>100%</strong><span>Free Learning</span></div>
            </div>
          </div>

          <div className="awareness-progress">
            <div className="awareness-progress-head">
              <strong>Your Learning Journey</strong>
              <span>{completed.length}/{awarenessLessons.length} completed</span>
            </div>
            <div className="awareness-progress-track">
              <div className="awareness-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <small>{progress}% of learning topics completed</small>
          </div>

          <div className="awareness-heading">
            <p className="section-label">EXPLORE AND LEARN</p>
            <h2>Cybersecurity Learning Topics</h2>
            <p>Choose a topic to understand common cyber threats and learn how to protect yourself.</p>
          </div>

          <div className="awareness-grid">
            {awarenessLessons.map((lesson, index) => (
              <article className="awareness-card" key={lesson.id}>
                <div className="awareness-card-top">
                  <span className="awareness-icon">{lesson.icon}</span>
                  {completed.includes(lesson.id) && <span className="awareness-done">✓ Completed</span>}
                </div>
                <span className="awareness-number">TOPIC {String(index + 1).padStart(2, "0")}</span>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
                <button type="button" className="awareness-open" onClick={() => openLesson(lesson)}>
                  {completed.includes(lesson.id) ? "Review Lesson →" : "Start Learning →"}
                </button>
              </article>
            ))}
          </div>

          <div className="awareness-tip">
            <span>💡</span>
            <div><h3>Cyber Safety Tip</h3><p>Think before you click. Always verify unexpected links, messages and requests for personal information.</p></div>
          </div>
        </>
      ) : (
        <div className="awareness-lesson">
          <button type="button" className="awareness-back" onClick={() => { setSelectedLesson(null); setSelectedAnswer(null); setChecked(false); }}>
            ← All Learning Topics
          </button>
          <div className="awareness-lesson-head">
            <span>{selectedLesson.icon}</span>
            <div><p className="section-label">TOPIC {String(selectedLesson.id).padStart(2, "0")}</p><h2>{selectedLesson.title}</h2><p>{selectedLesson.description}</p></div>
          </div>

          <article className="awareness-content-card">
            <h3>📖 Understanding the Topic</h3><p>{selectedLesson.introduction}</p>
          </article>
          <article className="awareness-content-card awareness-example">
            <h3>⚠️ Real-World Example</h3><p>{selectedLesson.example}</p>
          </article>
          <article className="awareness-content-card">
            <h3>🔎 Warning Signs to Watch For</h3>
            <ul>{selectedLesson.warningSigns.map((item, index) => <li key={index}>{item}</li>)}</ul>
          </article>
          <article className="awareness-content-card">
            <h3>🛡️ How to Stay Safe</h3>
            <ul>{selectedLesson.safety.map((item, index) => <li key={index}>{item}</li>)}</ul>
          </article>

          <article className="awareness-quiz">
            <p className="section-label">KNOWLEDGE CHECK</p>
            <h3>Test What You Learned</h3>
            <p className="awareness-quiz-question">{selectedLesson.question}</p>
            <div className="awareness-options">
              {selectedLesson.options.map((option, index) => (
                <button
                  type="button"
                  key={index}
                  disabled={checked}
                  className={[
                    "awareness-option",
                    selectedAnswer === index ? "selected" : "",
                    checked && index === selectedLesson.correct ? "correct" : "",
                    checked && selectedAnswer === index && selectedAnswer !== selectedLesson.correct ? "incorrect" : ""
                  ].join(" ")}
                  onClick={() => setSelectedAnswer(index)}
                >
                  <span>{String.fromCharCode(65 + index)}</span>{option}
                </button>
              ))}
            </div>
            {checked && (
              <div className={`awareness-feedback ${selectedAnswer === selectedLesson.correct ? "good" : "bad"}`}>
                <strong>{selectedAnswer === selectedLesson.correct ? "✓ Correct answer!" : "✗ Not quite. Learn from this!"}</strong>
                <p>{selectedLesson.explanation}</p>
              </div>
            )}
            {!checked ? (
              <button type="button" className="awareness-open" disabled={selectedAnswer === null} onClick={() => setChecked(true)}>
                Check Answer
              </button>
            ) : (
              <button type="button" className="awareness-open" onClick={completeLesson}>
                Complete Lesson →
              </button>
            )}
          </article>
        </div>
      )}

      <div className="awareness-footer">
        <p>Stay Alert. Stay Secure. Stay VSURAKSHA.</p>
        <button type="button" className="awareness-back" onClick={onBack}>← Back to Dashboard</button>
      </div>
    </section>
  );
}

// ==========================================
// MODULE PAGE
// ==========================================

function ModulePage({ module, onBack, token }) {
  const details = moduleInfo[module];

  if (!details) return null;

  if (module === "awareness") {
    return <CyberAwareness onBack={onBack} />;
  }

  if (module === "simulations" || module === "assessments") {
    return (
      <LearningModule
        moduleType={
          module === "simulations"
            ? "simulation"
            : "assessment"
        }
        token={token}
        apiUrl={API_URL}
        onBack={onBack}
      />
    );
  }

  return (
    <section className="community-section module-page">
      <div className="feature-icon">
        {details.icon}
      </div>

      <p className="section-label">VSURAKSHA MODULE</p>

      <h1>{details.title}</h1>

      <p>{details.description}</p>

      <div className="community-grid">
        {details.features.map((feature, index) => (
          <article className="community-card" key={index}>
            <h3>{index + 1}. {feature}</h3>
          </article>
        ))}
      </div>

      {["ai", "verification"].includes(module) && (
        <p className="community-note">
          Administrator module. Interactive functionality will be
          connected separately.
        </p>
      )}

      <button
        type="button"
        className="secondary-btn"
        onClick={onBack}
      >
        ← Back to Dashboard
      </button>
    </section>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  // AUTHENTICATION

  const [token, setToken] = useState(
    () => sessionStorage.getItem("vsurakshaToken") || ""
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        sessionStorage.getItem("vsurakshaUser")
      ) || null;
    } catch {
      return null;
    }
  });

  // ROLE IDENTIFICATION

  const role = String(user?.role || "").toLowerCase();

  const isAdmin = role === "admin";

  const isOrganizationUser =
    role === "user" &&
    Boolean(user?.organizationId);

  const isNormalUser =
    role === "user" &&
    !user?.organizationId;

  // NAVIGATION

  const [page, setPage] = useState("home");

  const [activeTab, setActiveTab] = useState(() => {
    let savedUser = null;

    try {
      savedUser = JSON.parse(
        sessionStorage.getItem("vsurakshaUser")
      );
    } catch {
      savedUser = null;
    }

    if (savedUser?.role?.toLowerCase() === "admin") {
      return "admin-dashboard";
    }

    if (
      savedUser?.role?.toLowerCase() === "user" &&
      savedUser?.organizationId
    ) {
      return "enterprise";
    }

    return "report";
  });

  const [accessMessage, setAccessMessage] = useState("");

  // ORGANIZATION ACCESS

  const [organizationDashboard, setOrganizationDashboard] =
    useState(null);

  const [organizationLoading, setOrganizationLoading] =
    useState(false);

  // AUTH MODAL

  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authMessage, setAuthMessage] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // USER REPORTS

  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsMessage, setReportsMessage] = useState("");

  // AUTHENTICATION FUNCTIONS

  function openAuth(mode = "login") {
    setAuthMode(mode);
    setAuthMessage("");
    setShowAuth(true);
  }

  function closeAuth() {
    setShowAuth(false);
    setAuthMessage("");
  }

  // LOGIN AND REGISTRATION

  async function handleAuth(event) {
    event.preventDefault();

    setAuthLoading(true);
    setAuthMessage("");

    try {
      const endpoint =
        authMode === "login"
          ? "/auth/login"
          : "/auth/register";

      const response = await fetch(API_URL + endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Authentication failed."
        );
      }

      let loginData = data;

      if (authMode === "register") {
        const loginResponse = await fetch(
          API_URL + "/auth/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              email: formData.email,
              password: formData.password
            })
          }
        );

        loginData = await loginResponse.json();

        if (!loginResponse.ok) {
          throw new Error(
            loginData.message || "Please login."
          );
        }
      }

      if (!loginData.token || !loginData.user) {
        throw new Error(
          "Login response is missing token or user information."
        );
      }

      const loggedInUser = loginData.user;

      sessionStorage.setItem(
        "vsurakshaToken",
        loginData.token
      );

      sessionStorage.setItem(
        "vsurakshaUser",
        JSON.stringify(loggedInUser)
      );

      setToken(loginData.token);
      setUser(loggedInUser);

      setOrganizationDashboard(null);
      setReports([]);
      setReportsMessage("");
      setAccessMessage("");

      setPage("dashboard");

      const loggedInRole = String(
        loggedInUser.role || ""
      ).toLowerCase();

      if (loggedInRole === "admin") {
        setActiveTab("admin-dashboard");
      } else if (
        loggedInRole === "user" &&
        loggedInUser.organizationId
      ) {
        setActiveTab("enterprise");
      } else {
        setActiveTab("report");
      }

      setShowAuth(false);

      setFormData({
        name: "",
        email: "",
        password: ""
      });

    } catch (error) {
      setAuthMessage(error.message);
    } finally {
      setAuthLoading(false);
    }
  }

  // ROLE-BASED MODULE ACCESS

  function handleFeatureClick(tab) {
    setAccessMessage("");

    // PUBLIC GLOBAL THREAT INTELLIGENCE

    if (tab === "global-intelligence") {
      setPage("public-intelligence");
      return;
    }

    // PUBLIC CYBER AWARENESS

    if (tab === "awareness" && (!token || !user)) {
      setActiveTab("awareness");
      setPage("public-awareness");
      return;
    }

    // LOGIN REQUIRED FOR OTHER MODULES

    if (!token || !user) {
      openAuth("login");
      return;
    }

    // ADMIN ACCESS

    if (isAdmin) {
      if (tab === "enterprise") {
        setAccessMessage(
          "Enterprise Workspace is available only to organization accounts."
        );
        return;
      }

      if (tab === "report") {
        setActiveTab("admin-dashboard");
      } else {
        setActiveTab(tab);
      }

      setPage("dashboard");
      return;
    }

    // ORGANIZATION USER ACCESS

    if (isOrganizationUser) {
      if (
        tab === "ai" ||
        tab === "verification"
      ) {
        setAccessMessage(
          "AI Analysis and Human Verification are restricted to administrators."
        );
        return;
      }

      setActiveTab(tab);
      setPage("dashboard");
      return;
    }

    // NORMAL USER ACCESS

    if (isNormalUser) {
      if (
        tab === "ai" ||
        tab === "verification" ||
        tab === "enterprise"
      ) {
        setAccessMessage(
          "You do not have permission to access this module."
        );
        return;
      }

      setActiveTab(tab);
      setPage("dashboard");
      return;
    }

    setAccessMessage(
      "Your account role is not recognized."
    );
  }

  function handleProtectedAction(tab = "report") {
    handleFeatureClick(tab);
  }

  // OPEN CORRECT DASHBOARD

  function openDashboard() {
    if (isAdmin) {
      setActiveTab("admin-dashboard");
    } else if (isOrganizationUser) {
      setActiveTab("enterprise");
    } else {
      setActiveTab("report");
    }

    setPage("dashboard");
  }

  // FETCH NORMAL USER REPORTS

  useEffect(() => {
    if (
      page !== "dashboard" ||
      !token ||
      !isNormalUser ||
      activeTab !== "reports"
    ) {
      return;
    }

    let cancelled = false;

    async function fetchReports() {
      setReportsLoading(true);
      setReportsMessage("");

      try {
        const response = await fetch(
          API_URL + "/threats/my-reports",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Could not load reports."
          );
        }

        if (!cancelled) {
          setReports(data.reports || []);
        }

      } catch (error) {
        if (!cancelled) {
          setReportsMessage(error.message);
        }
      } finally {
        if (!cancelled) {
          setReportsLoading(false);
        }
      }
    }

    fetchReports();

    return () => {
      cancelled = true;
    };

  }, [page, activeTab, token, isNormalUser]);

  // CHECK ORGANIZATION ACCESS

  useEffect(() => {
    if (
      page !== "dashboard" ||
      !token ||
      !isOrganizationUser
    ) {
      setOrganizationDashboard(null);
      setOrganizationLoading(false);
      return;
    }

    let cancelled = false;

    async function checkOrganization() {
      setOrganizationLoading(true);

      try {
        const response = await fetch(
          API_URL + "/organizations/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message ||
            "Organization dashboard is unavailable."
          );
        }

        if (!cancelled) {
          setOrganizationDashboard(data);
        }

      } catch (error) {
        if (!cancelled) {
          setOrganizationDashboard({
            error: error.message
          });
        }
      } finally {
        if (!cancelled) {
          setOrganizationLoading(false);
        }
      }
    }

    checkOrganization();

    return () => {
      cancelled = true;
    };

  }, [page, token, isOrganizationUser]);

  // LOGOUT

  function handleLogout() {
    sessionStorage.removeItem("vsurakshaToken");
    sessionStorage.removeItem("vsurakshaUser");

    setToken("");
    setUser(null);

    setReports([]);
    setReportsMessage("");

    setOrganizationDashboard(null);
    setOrganizationLoading(false);

    setAccessMessage("");

    setPage("home");
    setActiveTab("report");
  }

  // SHARED NAVIGATION

  function goToHome() {
    setPage("home");
    setAccessMessage("");
  }

  // RENDER

  return (
    <div className="app">

      {/* HOMEPAGE */}

      {page === "home" && (
        <>
          <nav className="navbar">
            <a href="#home" className="brand">
              🛡️ VSURAKSHA
            </a>

            <div className="nav-links">
              <a href="#home">Home</a>
              <a href="#features">Features</a>
              <a href="#about">About</a>

              <button
                className="login-btn"
                onClick={() =>
                  token
                    ? openDashboard()
                    : openAuth("login")
                }
              >
                {token ? "Dashboard" : "Login"}
              </button>

              <button
                className="login-btn"
                onClick={() => {
                  setAccessMessage("");
                  setPage("organization-register");
                }}
              >
                Register Organization
              </button>
            </div>
          </nav>

          {/* HERO */}

          <section className="hero" id="home">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="status-dot"></span>
                AI-POWERED CYBER THREAT INTELLIGENCE
              </div>

              <h1>
                Stay Alert.
                <br />
                Stay Secure.
                <br />
                <span>Stay VSURAKSHA.</span>
              </h1>

              <p className="description">
                A collaborative cybersecurity platform to report
                digital threats, analyze suspicious activities and
                build a safer digital community.
              </p>

              <div className="hero-actions">
                <button
                  className="primary-btn"
                  onClick={() =>
                    handleProtectedAction("report")
                  }
                >
                  {isAdmin
                    ? "Review Threats →"
                    : "Report a Threat →"}
                </button>

                <a href="#features" className="secondary-btn">
                  Explore Features
                </a>
              </div>

              <div className="hero-note">
                Protecting people. Strengthening digital security.
              </div>
            </div>

            <div className="hero-shield">
              <div className="shield-circle">
                <span>🛡️</span>
                <div className="shield-glow"></div>
              </div>

              <p>YOUR DIGITAL SAFETY MATTERS</p>
            </div>
          </section>

          {/* MISSION */}

          <section className="intro-section">
            <p className="section-label">OUR MISSION</p>
            <h2>Building a Safer Digital World</h2>
            <p>
              Identify threats, share intelligence and strengthen
              cybersecurity through collaboration.
            </p>
          </section>

          {/* FEATURES */}

          <section className="features" id="features">
            <div className="section-heading">
              <p className="section-label">OUR ECOSYSTEM</p>
              <h2>Explore Our Core Modules</h2>
              <p>
                Everything you need to support a safer digital environment.
              </p>
            </div>

            <div className="feature-grid">
              {features.map((feature) => (
                <article
                  className="feature-card"
                  key={feature.title}
                >
                  <div className="feature-icon">
                    {feature.icon}
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <button
                    type="button"
                    className="feature-link"
                    onClick={() =>
                      handleFeatureClick(feature.tab)
                    }
                  >
                    Explore Module →
                  </button>
                </article>
              ))}
            </div>

            {accessMessage && (
              <p className="modal-message">
                {accessMessage}
              </p>
            )}
          </section>

          {/* ABOUT */}

          <section className="about-section" id="about">
            <p className="section-label">ABOUT VSURAKSHA</p>
            <h2>Security Through Collaboration</h2>

            <p>
              VSURAKSHA is an AI-powered collaborative cybersecurity
              ecosystem designed to bring community-driven reporting,
              intelligent threat analysis and human verification
              together to create a safer digital environment.
            </p>

            <button
              className="primary-btn"
              onClick={() =>
                handleProtectedAction("awareness")
              }
            >
              Explore Cyber Awareness →
            </button>
          </section>

          {/* COMMUNITY */}

          <section className="community-section" id="community">
            <p className="section-label">OUR COMMUNITY</p>
            <h2>Stronger Together. Safer Together.</h2>

            <p>
              Join the VSURAKSHA community and become part of a
              collaborative effort to make the digital world safer.
            </p>

            <div className="community-grid">
              <div className="community-card">
                <h3>🤝 Share Knowledge</h3>
                <p>Share cybersecurity awareness and safety tips.</p>
              </div>

              <div className="community-card">
                <h3>📚 Learn Together</h3>
                <p>Improve your knowledge of online safety.</p>
              </div>

              <div className="community-card">
                <h3>🛡️ Protect Others</h3>
                <p>Help people recognize suspicious online activities.</p>
              </div>
            </div>
          </section>

          {/* FOOTER */}

          <footer className="footer">
            <a href="#home" className="brand">
              🛡️ VSURAKSHA
            </a>

            <p>Building a Safer Digital World.</p>

            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#features">Features</a>

              <button
                onClick={() =>
                  handleProtectedAction("report")
                }
              >
                {isAdmin ? "Review Threats" : "Report Threat"}
              </button>

              <a href="#about">About</a>
            </div>

            <p className="copyright">
              © 2026 VSURAKSHA. All rights reserved.
            </p>
          </footer>
        </>
      )}

      {/* ORGANIZATION REGISTRATION */}

      {page === "organization-register" && (
        <OrganizationRegistration onBack={goToHome} />
      )}

      {/* PUBLIC CYBER AWARENESS */}

      {page === "public-awareness" && (
        <div className="dashboard-page">
          <nav className="navbar">
            <a
              href="#home"
              className="brand"
              onClick={(event) => {
                event.preventDefault();
                goToHome();
              }}
            >
              🛡️ VSURAKSHA
            </a>

            <div className="nav-links">
              {!token && (
                <button
                  className="login-btn"
                  onClick={() => openAuth("login")}
                >
                  Login
                </button>
              )}

              {token && (
                <button
                  className="login-btn"
                  onClick={openDashboard}
                >
                  Dashboard
                </button>
              )}
            </div>
          </nav>

          <div className="dashboard-content">
            <ModulePage
              module="awareness"
              token={token}
              onBack={goToHome}
            />
          </div>
        </div>
      )}

      {/* PUBLIC GLOBAL THREAT INTELLIGENCE */}

      {page === "public-intelligence" && (
        <div className="dashboard-page">
          <nav className="navbar">
            <a
              href="#home"
              className="brand"
              onClick={(event) => {
                event.preventDefault();
                goToHome();
              }}
            >
              🛡️ VSURAKSHA
            </a>

            <div className="nav-links">
              {!token && (
                <button
                  className="login-btn"
                  onClick={() => openAuth("login")}
                >
                  Login
                </button>
              )}

              {token && (
                <button
                  className="login-btn"
                  onClick={openDashboard}
                >
                  Dashboard
                </button>
              )}
            </div>
          </nav>

          <div className="dashboard-content">
            <GlobalThreatIntelligence />

            <button
              type="button"
              className="secondary-btn"
              onClick={goToHome}
            >
              ← Back to Homepage
            </button>
          </div>
        </div>
      )}

      {/* DASHBOARDS */}

      {page === "dashboard" && user && token && (
        <section className="dashboard-page">

          {/* COMMON NAVBAR */}

          <nav className="navbar">
            <a
              href="#dashboard"
              className="brand"
              onClick={(event) => {
                event.preventDefault();
                goToHome();
              }}
            >
              🛡️ VSURAKSHA
            </a>

            <div className="nav-links">
              <span>Welcome, {user.name}</span>

              <button
                className="login-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </nav>

          {/* ADMIN DASHBOARD */}

          {isAdmin && (
            <div className="dashboard-content">

              {activeTab === "admin-dashboard" && (
                <AdminDashboard token={token} />
              )}

              {activeTab === "ai" && (
                <ModulePage
                  module="ai"
                  token={token}
                  onBack={() =>
                    setActiveTab("admin-dashboard")
                  }
                />
              )}

              {activeTab === "verification" && (
                <ModulePage
                  module="verification"
                  token={token}
                  onBack={() =>
                    setActiveTab("admin-dashboard")
                  }
                />
              )}

              {activeTab === "awareness" && (
                <ModulePage
                  module="awareness"
                  token={token}
                  onBack={() =>
                    setActiveTab("admin-dashboard")
                  }
                />
              )}

              {activeTab === "simulations" && (
                <ModulePage
                  module="simulations"
                  token={token}
                  onBack={() =>
                    setActiveTab("admin-dashboard")
                  }
                />
              )}

              {activeTab === "assessments" && (
                <ModulePage
                  module="assessments"
                  token={token}
                  onBack={() =>
                    setActiveTab("admin-dashboard")
                  }
                />
              )}

              <button
                type="button"
                className="secondary-btn"
                onClick={goToHome}
              >
                ← Back to Homepage
              </button>
            </div>
          )}

          {/* ORGANIZATION DASHBOARD */}

          {isOrganizationUser && (
            <div className="dashboard-content">

              <div className="dashboard-heading">
                <p className="section-label">
                  ORGANIZATION WORKSPACE
                </p>

                <h1>Welcome, {user.name}!</h1>

                <p>
                  Manage your organization's cybersecurity activities.
                </p>
              </div>

              {organizationLoading && (
                <p>Checking organization access...</p>
              )}

              {!organizationLoading &&
                organizationDashboard?.error && (
                  <section className="community-section">
                    <h2>Organization Dashboard Unavailable</h2>
                    <p>{organizationDashboard.error}</p>
                  </section>
                )}

              {!organizationLoading &&
                organizationDashboard &&
                !organizationDashboard.error && (
                  <>
                    {activeTab === "enterprise" && (
                      <EnterpriseWorkspace token={token} />
                    )}

                    {[
                      "awareness",
                      "simulations",
                      "assessments"
                    ].includes(activeTab) && (
                      <ModulePage
                        module={activeTab}
                        token={token}
                        onBack={() =>
                          setActiveTab("enterprise")
                        }
                      />
                    )}

                    {activeTab === "report" && (
                      <section className="community-section">
                        <h2>Organization Threat Reporting</h2>

                        <p>
                          Submit a new threat report through your
                          organization's private workspace.
                        </p>

                        <button
                          className="primary-btn"
                          onClick={() =>
                            setActiveTab("enterprise")
                          }
                        >
                          Open Enterprise Workspace →
                        </button>
                      </section>
                    )}
                  </>
                )}

              <button
                className="secondary-btn"
                onClick={goToHome}
              >
                ← Back to Homepage
              </button>
            </div>
          )}

          {/* NORMAL USER DASHBOARD */}

          {isNormalUser && (
            <div className="dashboard-content">

              <div className="dashboard-heading">
                <p className="section-label">
                  USER WORKSPACE
                </p>

                <h1>Welcome, {user.name}!</h1>

                <p>
                  Manage your cybersecurity activities here.
                </p>
              </div>

              {/* USER DASHBOARD CARDS */}

              <div className="dashboard-grid">
                <button
                  className="dashboard-card"
                  onClick={() => setActiveTab("report")}
                >
                  <span>📝</span>
                  <h3>Report a Threat</h3>
                  <p>
                    Submit suspicious links, messages and activities.
                  </p>
                </button>

                <button
                  className="dashboard-card"
                  onClick={() => setActiveTab("reports")}
                >
                  <span>📋</span>
                  <h3>My Reports</h3>
                  <p>View the threats you have reported.</p>
                </button>

                <button
                  className="dashboard-card"
                  onClick={() => setActiveTab("awareness")}
                >
                  <span>📚</span>
                  <h3>Cyber Awareness</h3>
                  <p>Learn cybersecurity.</p>
                </button>
              </div>

              {/* USER TABS */}

              <div className="dashboard-tabs">
                <button
                  className={
                    activeTab === "report" ? "active-tab" : ""
                  }
                  onClick={() => setActiveTab("report")}
                >
                  Report a Threat
                </button>

                <button
                  className={
                    activeTab === "reports" ? "active-tab" : ""
                  }
                  onClick={() => setActiveTab("reports")}
                >
                  My Reports
                </button>

                <button
                  className={
                    activeTab === "awareness" ? "active-tab" : ""
                  }
                  onClick={() => setActiveTab("awareness")}
                >
                  Cyber Awareness
                </button>

                <button
                  className={
                    activeTab === "simulations" ? "active-tab" : ""
                  }
                  onClick={() => setActiveTab("simulations")}
                >
                  Security Simulations
                </button>

                <button
                  className={
                    activeTab === "assessments" ? "active-tab" : ""
                  }
                  onClick={() => setActiveTab("assessments")}
                >
                  Security Assessments
                </button>
              </div>

              {/* REPORT A THREAT */}

              {activeTab === "report" && (
                <ThreatReport token={token} />
              )}

              {/* MY REPORTS */}

              {activeTab === "reports" && (
                <section className="report-section">
                  <h2>My Threat Reports</h2>

                  {reportsLoading && (
                    <p>Loading your reports...</p>
                  )}

                  {reportsMessage && (
                    <p className="report-message">
                      {reportsMessage}
                    </p>
                  )}

                  {!reportsLoading &&
                    !reportsMessage &&
                    reports.length === 0 && (
                      <p>
                        You have not submitted any reports yet.
                      </p>
                    )}

                  {reports.map((report) => (
                    <article
                      className="community-card"
                      key={report._id}
                    >
                      <h3>{report.category}</h3>
                      <p>{report.description}</p>

                      <p>
                        <strong>Suspicious content:</strong>{" "}
                        {report.suspiciousContent}
                      </p>

                      <p>
                        <strong>Status:</strong> {report.status}
                      </p>

                      <small>
                        Submitted:{" "}
                        {new Date(
                          report.createdAt
                        ).toLocaleString()}
                      </small>
                    </article>
                  ))}
                </section>
              )}

              {/* SHARED MODULES */}

              {[
                "awareness",
                "simulations",
                "assessments"
              ].includes(activeTab) && (
                <ModulePage
                  module={activeTab}
                  token={token}
                  onBack={() =>
                    setActiveTab("report")
                  }
                />
              )}

              <button
                className="secondary-btn"
                onClick={goToHome}
              >
                ← Back to Homepage
              </button>
            </div>
          )}

          {/* UNKNOWN ROLE */}

          {!isAdmin &&
            !isOrganizationUser &&
            !isNormalUser && (
              <div className="dashboard-content">
                <h2>Account Role Not Recognized</h2>

                <p>
                  Your account does not contain a supported role.
                  Please check the backend login response.
                </p>

                <button
                  className="login-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
        </section>
      )}

      {/* LOGIN AND REGISTRATION MODAL */}

      {showAuth && (
        <div
          className="modal-overlay"
          onClick={closeAuth}
        >
          <div
            className="modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={closeAuth}
              aria-label="Close authentication"
            >
              ×
            </button>

            <div className="modal-icon">🛡️</div>

            <h2>
              {authMode === "login"
                ? "Welcome to VSURAKSHA"
                : "Create Your Account"}
            </h2>

            <p>
              {authMode === "login"
                ? "Login to access your dashboard."
                : "Register to join the VSURAKSHA community."}
            </p>

            <form onSubmit={handleAuth}>
              {authMode === "register" && (
                <>
                  <label>Full Name</label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        name: event.target.value
                      })
                    }
                    required
                  />
                </>
              )}

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    email: event.target.value
                  })
                }
                required
              />

              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(event) =>
                  setFormData({
                    ...formData,
                    password: event.target.value
                  })
                }
                minLength={8}
                required
              />

              <button
                type="submit"
                className="primary-btn full-btn"
                disabled={authLoading}
              >
                {authLoading
                  ? "Please wait..."
                  : authMode === "login"
                    ? "Login"
                    : "Register"}
              </button>
            </form>

            {authMessage && (
              <p className="modal-message">
                {authMessage}
              </p>
            )}

            <p>
              {authMode === "login"
                ? "Don't have an account? "
                : "Already have an account? "}

              <button
                type="button"
                className="feature-link"
                onClick={() => {
                  setAuthMode(
                    authMode === "login"
                      ? "register"
                      : "login"
                  );

                  setAuthMessage("");
                }}
              >
                {authMode === "login"
                  ? "Register"
                  : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
