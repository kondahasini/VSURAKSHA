
import "./App.css";
import ThreatReport from "./ThreatReport";

function App() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>🛡️ VSURAKSHA</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <button className="login-btn">Login</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <p className="tagline">
          AI-POWERED CYBER THREAT INTELLIGENCE
        </p>

        <h1>
          Stay Alert.
          <br />
          Stay Secure.
          <br />
          <span>Stay VSURAKSHA.</span>
        </h1>

        <p className="description">
          A collaborative platform to report cyber threats,
          analyze suspicious activities, and build a safer
          digital community.
        </p>

        <a href="#report">
          <button className="report-btn">
            Report a Threat
          </button>
        </a>
      </section>

      {/* Threat Reporting Module */}
      <ThreatReport />

      {/* Seven Core Modules */}
      <section className="features" id="features">
        <h2>Our Core Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>🔍 Threat Reporting</h3>
            <p>
              Report suspicious links, messages, emails and cyber threats.
            </p>
          </div>

          <div className="feature-card">
            <h3>🤖 AI Analysis</h3>
            <p>
              Identify suspicious patterns using AI-assisted threat analysis.
            </p>
          </div>

          <div className="feature-card">
            <h3>🛡️ Human Verification</h3>
            <p>
              Help verify reported threats through expert review.
            </p>
          </div>

          <div className="feature-card">
            <h3>📚 Cyber Awareness</h3>
            <p>
              Learn cybersecurity through quizzes, tutorials and safety tips.
            </p>
          </div>

          <div className="feature-card">
            <h3>🎯 Security Simulations</h3>
            <p>
              Conduct authorized phishing-awareness exercises.
            </p>
          </div>

          <div className="feature-card">
            <h3>🏢 Enterprise Workspace</h3>
            <p>
              Provide private and isolated workspaces for organizations.
            </p>
          </div>

          <div className="feature-card">
            <h3>📊 Security Assessments</h3>
            <p>
              Evaluate defensive capabilities and identify improvements.
            </p>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="features" id="about">
        <h2>About VSURAKSHA</h2>

        <p className="description">
          VSURAKSHA is an AI-powered collaborative cybersecurity
          ecosystem that brings community-driven reporting,
          intelligent threat analysis and human verification
          together to create a safer digital environment.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 VSURAKSHA. Building a Safer Digital World.</p>
      </footer>

    </div>
  );
}

export default App;
