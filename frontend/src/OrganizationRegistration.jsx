
import { useState } from "react";
import "./OrganizationRegistration.css";

const API_URL = "http://localhost:5000/api";

function OrganizationRegistration({ onBack }) {
  const [formData, setFormData] = useState({
    organizationName: "",
    officialEmail: "",
    password: "",
    contactPerson: "",
    phone: "",
    businessType: ""
  });

  const [organizationId, setOrganizationId] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("register");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // ORGANIZATION REGISTRATION
  async function handleRegister(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/organizations/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Organization registration failed."
        );
      }

      if (!data.organizationId) {
        throw new Error(
          "Registration response did not contain an organization ID."
        );
      }

      setOrganizationId(data.organizationId);
      setStep("verify");
      setMessage(data.message || "OTP sent to your official email.");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  // EMAIL OTP VERIFICATION
  async function handleVerifyOTP(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/organizations/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            organizationId,
            otp
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "OTP verification failed."
        );
      }

      setStep("pending");
      setMessage(
        data.message || "Email verified successfully."
      );

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="org-page">

      <button
        type="button"
        className="org-back-button"
        onClick={onBack}
      >
        ← Back to Homepage
      </button>

      <div className="org-layout">

        {/* LEFT SIDE */}
        <div className="org-intro">

          <div className="org-logo">🛡️</div>

          <p className="org-eyebrow">
            VSURAKSHA ENTERPRISE
          </p>

          <h1>
            Secure your organization.
            <span> Strengthen digital trust.</span>
          </h1>

          <p className="org-intro-text">
            Join the VSURAKSHA enterprise ecosystem to report
            cyber threats, protect your organization and access
            a private cybersecurity workspace.
          </p>

          <div className="org-benefits">
            <div>
              <span>✓</span>
              Private organizational workspace
            </div>

            <div>
              <span>✓</span>
              Organization-specific threat reports
            </div>

            <div>
              <span>✓</span>
              Access to verified threat intelligence
            </div>
          </div>

        </div>

        {/* RIGHT SIDE REGISTRATION CARD */}
        <section className="org-form-card">

          <div className="org-card-heading">

            <div className="org-card-icon">
              {step === "register"
                ? "🏢"
                : step === "verify"
                  ? "✉️"
                  : "⏳"}
            </div>

            <p className="org-eyebrow">
              ENTERPRISE ACCOUNT
            </p>

            <h2>
              {step === "register"
                ? "Register your organization"
                : step === "verify"
                  ? "Verify your email"
                  : "Registration submitted"}
            </h2>

            <p>
              {step === "register"
                ? "Enter your organization details to get started."
                : step === "verify"
                  ? "Enter the six-digit verification code sent to your official email."
                  : "Your email has been verified. Your organization is awaiting admin approval."}
            </p>

          </div>

          {/* REGISTRATION FORM */}
          {step === "register" && (
            <form
              className="org-form"
              onSubmit={handleRegister}
            >

              <div className="org-form-grid">

                <div className="org-field">
                  <label htmlFor="organizationName">
                    Organization Name *
                  </label>

                  <input
                    id="organizationName"
                    name="organizationName"
                    type="text"
                    placeholder="e.g. ABC Technologies"
                    value={formData.organizationName}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="org-field">
                  <label htmlFor="officialEmail">
                    Official Email *
                  </label>

                  <input
                    id="officialEmail"
                    name="officialEmail"
                    type="email"
                    placeholder="name@company.com"
                    value={formData.officialEmail}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="org-field">
                  <label htmlFor="contactPerson">
                    Contact Person *
                  </label>

                  <input
                    id="contactPerson"
                    name="contactPerson"
                    type="text"
                    placeholder="Enter contact person's name"
                    value={formData.contactPerson}
                    onChange={updateField}
                    required
                  />
                </div>

                <div className="org-field">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter contact number"
                    value={formData.phone}
                    onChange={updateField}
                  />
                </div>

                <div className="org-field org-full-width">
                  <label htmlFor="businessType">
                    Business Type *
                  </label>

                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={updateField}
                    required
                  >
                    <option value="">
                      Select your industry
                    </option>

                    <option value="Banking and Finance">
                      Banking and Finance
                    </option>

                    <option value="Information Technology">
                      Information Technology
                    </option>

                    <option value="Healthcare">
                      Healthcare
                    </option>

                    <option value="Education">
                      Education
                    </option>

                    <option value="Government">
                      Government
                    </option>

                    <option value="E-commerce">
                      E-commerce
                    </option>

                    <option value="Telecommunications">
                      Telecommunications
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="org-field org-full-width">
                  <label htmlFor="password">
                    Create Password *
                  </label>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Minimum 8 characters"
                    value={formData.password}
                    onChange={updateField}
                    minLength={8}
                    required
                  />
                </div>

              </div>

              <button
                type="submit"
                className="org-submit-button"
                disabled={loading}
              >
                {loading
                  ? "Submitting..."
                  : "Register Organization →"}
              </button>

              <p className="org-form-note">
                By registering, your organization agrees to
                complete email verification and admin approval.
              </p>

            </form>
          )}

          {/* OTP VERIFICATION */}
          {step === "verify" && (
            <form
              className="org-verify-form"
              onSubmit={handleVerifyOTP}
            >

              <div className="org-otp-icon">✉️</div>

              <label htmlFor="otp">
                Six-Digit Verification Code
              </label>

              <input
                id="otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="000000"
                value={otp}
                onChange={(event) =>
                  setOtp(
                    event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6)
                  )
                }
                maxLength={6}
                required
              />

              <button
                type="submit"
                className="org-submit-button"
                disabled={loading || otp.length !== 6}
              >
                {loading ? "Verifying..." : "Verify Email →"}
              </button>

              <p className="org-form-note">
                Please check your official email for the OTP.
              </p>

            </form>
          )}

          {/* ADMIN APPROVAL STATUS */}
          {step === "pending" && (
            <div className="org-pending">

              <div className="org-success-icon">✓</div>

              <h3>Email Verified Successfully!</h3>

              <p>
                Your organization registration has been submitted.
                The VSURAKSHA administration team must review
                and approve your organization before workspace access.
              </p>

              <div className="org-status">
                <span></span>
                Awaiting Admin Approval
              </div>

              <button
                type="button"
                className="org-submit-button"
                onClick={onBack}
              >
                Back to Homepage
              </button>

            </div>
          )}

          {message && step !== "pending" && (
            <div
              className="org-message"
              role="status"
            >
              {message}
            </div>
          )}

        </section>

      </div>

      <footer className="org-footer">
        🛡️ VSURAKSHA — Building a Safer Digital World.
      </footer>

    </main>
  );
}

export default OrganizationRegistration;
