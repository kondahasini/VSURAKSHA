
import { useEffect, useState } from "react";
import "./App.css";

import ThreatReport from "./ThreatReport";
import EnterpriseWorkspace from "./EnterpriseWorkspace";
import OrganizationRegistration from "./OrganizationRegistration";
import "./OrganizationRegistration.css";
const API_URL = "http://localhost:5000/api";

const features = [
  {
    icon: "🔍",
    title: "Threat Reporting",
    description: "Report suspicious links, messages, emails and cyber threats."
  },
  {
    icon: "🤖",
    title: "AI Analysis",
    description: "Identify suspicious patterns using AI-assisted analysis."
  },
  {
    icon: "🛡️",
    title: "Human Verification",
    description: "Help verify reported threats through expert review."
  },
  {
    icon: "📚",
    title: "Cyber Awareness",
    description: "Learn cybersecurity through quizzes and tutorials."
  },
  {
    icon: "🎯",
    title: "Security Simulations",
    description: "Improve security awareness through safe simulations."
  },
  {
    icon: "🏢",
    title: "Enterprise Workspace",
    description: "Provide private workspaces for organizations."
  },
  {
    icon: "📊",
    title: "Security Assessments",
    description: "Evaluate defensive capabilities and identify improvements."
  }
];

function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem("vsurakshaToken") || ""
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem("vsurakshaUser")) || null;
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState("home");
  const [activeTab, setActiveTab] = useState("report");

  const [organizationDashboard, setOrganizationDashboard] = useState(null);
  const [organizationLoading, setOrganizationLoading] = useState(false);

  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [authMessage, setAuthMessage] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [reportsMessage, setReportsMessage] = useState("");

  // NORMAL USER LOGIN AND REGISTRATION
  async function handleAuth(event) {
    event.preventDefault();

    setAuthLoading(true);
    setAuthMessage("");

    try {
      const endpoint =
        authMode === "login" ? "/auth/login" : "/auth/register";

      const response = await fetch(API_URL + endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed.");
      }

      let loginData = data;

      // Login after successful normal user registration.
      if (authMode === "register") {
        const loginResponse = await fetch(API_URL + "/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password
          })
        });

        loginData = await loginResponse.json();

        if (!loginResponse.ok) {
          throw new Error(
            "Registration successful! Please login with your new account."
          );
        }
      }

      sessionStorage.setItem("vsurakshaToken", loginData.token);
      sessionStorage.setItem(
        "vsurakshaUser",
        JSON.stringify(loginData.user)
      );

      setToken(loginData.token);
      setUser(loginData.user);

      setOrganizationDashboard(null);
      setReports([]);
      setReportsMessage("");

      setPage("dashboard");
      setActiveTab("report");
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

  // OPEN LOGIN OR REGISTRATION MODAL
  function openAuth(mode = "login") {
    setAuthMode(mode);
    setAuthMessage("");
    setShowAuth(true);
  }

  // PROTECTED USER ACTIONS
  function handleProtectedAction(tab = "report") {
    if (token && user) {
      setPage("dashboard");
      setActiveTab(tab);
    } else {
      openAuth("login");
    }
  }

  // HANDLE HOMEPAGE FEATURE BUTTONS
  function handleFeatureClick(featureTitle) {
    if (featureTitle === "Enterprise Workspace") {
      setPage("organization-register");
      return;
    }

    if (featureTitle === "Threat Reporting") {
      handleProtectedAction("report");
      return;
    }

    if (featureTitle === "AI Analysis") {
      handleProtectedAction("ai");
      return;
    }

    if (featureTitle === "Human Verification") {
      handleProtectedAction("verification");
      return;
    }

    if (featureTitle === "Cyber Awareness") {
      handleProtectedAction("awareness");
      return;
    }

    if (featureTitle === "Security Simulations") {
      handleProtectedAction("simulations");
      return;
    }

    if (featureTitle === "Security Assessments") {
      handleProtectedAction("assessments");
      return;
    }

    handleProtectedAction("community");
  }

  // FETCH NORMAL USER REPORTS
  useEffect(() => {
    if (page !== "dashboard" || activeTab !== "reports" || !token) {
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
          throw new Error(data.message || "Could not load reports.");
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
  }, [page, activeTab, token]);

  // CHECK WHETHER THE USER BELONGS TO AN APPROVED ORGANIZATION
  useEffect(() => {
    if (page !== "dashboard" || !token) {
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

        if (!cancelled) {
          setOrganizationDashboard(
            response.ok ? data : null
          );
        }

      } catch {
        if (!cancelled) {
          setOrganizationDashboard(null);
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
  }, [page, token]);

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

    setPage("home");
    setActiveTab("report");
  }

  // CLOSE AUTHENTICATION MODAL
  function closeAuth() {
    setShowAuth(false);
    setAuthMessage("");
  }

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
                  token ? setPage("dashboard") : openAuth("login")
                }
              >
                {token ? "Dashboard" : "Login"}
              </button>

              <button
                className="login-btn"
                onClick={() => setPage("organization-register")}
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
                  onClick={() => handleProtectedAction("report")}
                >
                  Report a Threat →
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
                <article className="feature-card" key={feature.title}>
                  <div className="feature-icon">{feature.icon}</div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <button
                    className="feature-link"
                    onClick={() => handleFeatureClick(feature.title)}
                  >
                    Explore Module →
                  </button>
                </article>
              ))}
            </div>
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
              onClick={() => handleProtectedAction("community")}
            >
              Join the Community →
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

            <button
              className="primary-btn"
              onClick={() => handleProtectedAction("community")}
            >
              Join the Community →
            </button>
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

              <button onClick={() => handleProtectedAction("report")}>
                Report Threat
              </button>

              <a href="#about">About</a>
            </div>

            <p className="copyright">
              © 2026 VSURAKSHA. All rights reserved.
            </p>
          </footer>
        </>
      )}

      {/* ORGANIZATION REGISTRATION PAGE */}
      {page === "organization-register" && (
        <OrganizationRegistration
          onBack={() => setPage("home")}
        />
      )}

      {/* USER DASHBOARD */}
      {page === "dashboard" && user && token && (
        <section className="dashboard-page">
          <nav className="navbar">
            <a
              href="#dashboard"
              className="brand"
              onClick={(event) => {
                event.preventDefault();
                setPage("home");
              }}
            >
              🛡️ VSURAKSHA
            </a>

            <div className="nav-links">
              <span>Welcome, {user.name}</span>

              <button className="login-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </nav>

          <div className="dashboard-content">
            <div className="dashboard-heading">
              <p className="section-label">USER WORKSPACE</p>

              <h1>Welcome, {user.name}!</h1>

              <p>Manage your cybersecurity activities here.</p>
            </div>

            {/* DASHBOARD CARDS */}
            <div className="dashboard-grid">
              <button
                className="dashboard-card"
                onClick={() => setActiveTab("report")}
              >
                <span>📝</span>
                <h3>Report a Threat</h3>
                <p>Submit suspicious links, messages and activities.</p>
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
                onClick={() => setActiveTab("community")}
              >
                <span>🤝</span>
                <h3>Community</h3>
                <p>Learn, share knowledge and protect others.</p>
              </button>

              {organizationDashboard && (
                <button
                  className="dashboard-card"
                  onClick={() => setActiveTab("enterprise")}
                >
                  <span>🏢</span>
                  <h3>Enterprise Workspace</h3>
                  <p>
                    Manage your organization's private threat reports.
                  </p>
                </button>
              )}
            </div>

            {organizationLoading && (
              <p>Checking organization access...</p>
            )}

            {/* DASHBOARD TABS */}
            <div className="dashboard-tabs">
              <button
                className={activeTab === "report" ? "active-tab" : ""}
                onClick={() => setActiveTab("report")}
              >
                Report a Threat
              </button>

              <button
                className={activeTab === "reports" ? "active-tab" : ""}
                onClick={() => setActiveTab("reports")}
              >
                My Reports
              </button>

              <button
                className={activeTab === "community" ? "active-tab" : ""}
                onClick={() => setActiveTab("community")}
              >
                Community
              </button>

              {organizationDashboard && (
                <button
                  className={activeTab === "enterprise" ? "active-tab" : ""}
                  onClick={() => setActiveTab("enterprise")}
                >
                  Enterprise Workspace
                </button>
              )}
            </div>

            {/* REPORT A THREAT */}
            {activeTab === "report" && (
              <ThreatReport token={token} />
            )}

            {/* MY REPORTS */}
            {activeTab === "reports" && (
              <section className="report-section">
                <h2>My Threat Reports</h2>

                {reportsLoading && <p>Loading your reports...</p>}

                {reportsMessage && (
                  <p className="report-message">{reportsMessage}</p>
                )}

                {!reportsLoading &&
                  !reportsMessage &&
                  reports.length === 0 && (
                    <p>You have not submitted any reports yet.</p>
                  )}

                {reports.map((report) => (
                  <article className="community-card" key={report._id}>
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
                      {new Date(report.createdAt).toLocaleString()}
                    </small>
                  </article>
                ))}
              </section>
            )}

            {/* COMMUNITY */}
            {activeTab === "community" && (
              <section className="community-section">
                <h2>Welcome to the VSURAKSHA Community!</h2>

                <p>
                  Learn cybersecurity, share awareness and help
                  protect people from online threats.
                </p>

                <div className="community-grid">
                  <div className="community-card">
                    <h3>🤝 Share Knowledge</h3>
                    <p>Help others understand cybersecurity.</p>
                  </div>

                  <div className="community-card">
                    <h3>📚 Learn Together</h3>
                    <p>Improve your online safety knowledge.</p>
                  </div>

                  <div className="community-card">
                    <h3>🛡️ Protect Others</h3>
                    <p>Report suspicious activities responsibly.</p>
                  </div>
                </div>

                <p className="community-note">
                  More community features are coming soon!
                </p>
              </section>
            )}

            {/* ENTERPRISE WORKSPACE */}
            {activeTab === "enterprise" && organizationDashboard && (
              <EnterpriseWorkspace token={token} />
            )}

            {/* PLACEHOLDER FOR MODULES NOT YET IMPLEMENTED */}
            {[
              "ai",
              "verification",
              "awareness",
              "simulations",
              "assessments"
            ].includes(activeTab) && (
              <section className="community-section">
                <h2>Module Coming Soon</h2>
                <p>
                  This VSURAKSHA module is not yet available.
                  More functionality will be added soon.
                </p>
              </section>
            )}

            <button
              className="secondary-btn"
              onClick={() => setPage("home")}
            >
              Back to Homepage
            </button>
          </div>
        </section>
      )}

      {/* LOGIN AND NORMAL REGISTRATION MODAL */}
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
              <p className="modal-message">{authMessage}</p>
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
                    authMode === "login" ? "register" : "login"
                  );
                  setAuthMessage("");
                }}
              >
                {authMode === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
