
import { useState } from "react";

function ThreatReport({ token, onReportSubmitted }) {
  const [formData, setFormData] = useState({
    category: "",
    suspiciousContent: "",
    description: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!token) {
      setMessage("Please login before submitting a report.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/threats",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Report submission failed."
        );
      }

      setMessage(
        "Threat report submitted successfully!"
      );

      setFormData({
        category: "",
        suspiciousContent: "",
        description: ""
      });

      // Refresh the organization dashboard after submission.
      if (onReportSubmitted) {
        await onReportSubmitted();
      }

    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="report-section" id="report">
      <h2>Report a Cyber Threat</h2>

      <p>
        Help us identify suspicious online activities and protect
        the digital community.
      </p>

      <form onSubmit={handleSubmit}>
        <label>Threat Category *</label>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select category</option>
          <option value="Phishing">Phishing</option>
          <option value="Online Fraud">Online Fraud</option>
          <option value="Fake Website">Fake Website</option>
          <option value="Banking Scam">Banking Scam</option>
          <option value="Suspicious Message">Suspicious Message</option>
          <option value="Email Scam">Email Scam</option>
          <option value="Other">Other</option>
        </select>

        <label>Suspicious URL or Message *</label>

        <textarea
          name="suspiciousContent"
          placeholder="Paste suspicious URL, email or message here"
          value={formData.suspiciousContent}
          onChange={handleChange}
          required
        />

        <label>Description *</label>

        <textarea
          name="description"
          placeholder="Explain why you think this is suspicious"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Report"}
        </button>

        {message && (
          <p className="report-message">{message}</p>
        )}
      </form>
    </section>
  );
}

export default ThreatReport;
