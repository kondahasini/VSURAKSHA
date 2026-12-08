
import { useState } from "react";

function ThreatReport() {
  const [formData, setFormData] = useState({
    category: "",
    suspiciousContent: "",
    description: "",
    email: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.category ||
      !formData.suspiciousContent.trim() ||
      !formData.description.trim()
    ) {
      setMessage("Please fill all required fields.");
      return;
    }

    console.log("Threat Report:", formData);

    setMessage("Your threat report has been submitted successfully!");

    setFormData({
      category: "",
      suspiciousContent: "",
      description: "",
      email: ""
    });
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

        <label>Email (Optional)</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />

        <button type="submit">
          Submit Report
        </button>

        {message && <p className="report-message">{message}</p>}

      </form>

    </section>
  );
}

export default ThreatReport;
