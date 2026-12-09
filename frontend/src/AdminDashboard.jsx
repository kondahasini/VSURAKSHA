
import { useEffect, useState } from "react";
import "./AdminDashboard.css";

const API_URL = "http://localhost:5000/api";

function AdminDashboard({ token }) {
  const [activeSection, setActiveSection] = useState("organizations");

  // ORGANIZATIONS
  const [organizations, setOrganizations] = useState([]);
  const [organizationLoading, setOrganizationLoading] = useState(false);

  // THREAT REPORTS
  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);

  // THREAT INTELLIGENCE
  const [intelligence, setIntelligence] = useState([]);
  const [intelligenceLoading, setIntelligenceLoading] = useState(false);

  // MESSAGES AND PROCESSING
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const [processingId, setProcessingId] = useState("");

  // INTELLIGENCE FORM
  const [selectedReport, setSelectedReport] = useState(null);

  const [intelligenceForm, setIntelligenceForm] = useState({
    threatTitle: "",
    sanitizedDescription: "",
    recommendedAction: ""
  });

  // API HEADERS
  function getHeaders() {
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    };
  }

  // DISPLAY MESSAGE
  function showMessage(text, type = "success") {
    setMessage(text);
    setMessageType(type);
  }

  // FETCH ORGANIZATIONS
  async function fetchOrganizations() {
    setOrganizationLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/organization-admin/pending`,
        { headers: getHeaders() }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load organizations.");
      }

      setOrganizations(data.organizations || []);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setOrganizationLoading(false);
    }
  }

  // APPROVE OR REJECT ORGANIZATION
  async function updateOrganization(id, action) {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this organization?`
    );

    if (!confirmed) return;

    setProcessingId(id);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/organization-admin/${id}/${action}`,
        {
          method: "PATCH",
          headers: getHeaders(),
          body: JSON.stringify({})
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Could not ${action} organization.`);
      }

      showMessage(data.message || `Organization ${action} successful.`);
      await fetchOrganizations();
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setProcessingId("");
    }
  }

  // FETCH ORGANIZATION THREAT REPORTS
  async function fetchReports() {
    setReportsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/intelligence-admin/reports`,
        { headers: getHeaders() }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load threat reports.");
      }

      setReports(data.reports || []);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setReportsLoading(false);
    }
  }

  // ACCEPT OR REJECT ORGANIZATION THREAT REPORT
  async function reviewReport(id, action) {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this threat report?`
    );

    if (!confirmed) return;

    setProcessingId(id);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/intelligence-admin/reports/${id}/${action}`,
        {
          method: "PATCH",
          headers: getHeaders(),
          body: JSON.stringify({})
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Could not ${action} report.`);
      }

      showMessage(data.message || `Threat report ${action} successful.`);
      await fetchReports();
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setProcessingId("");
    }
  }

  // FETCH PENDING INTELLIGENCE
  async function fetchIntelligence() {
    setIntelligenceLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/intelligence-admin/pending`,
        { headers: getHeaders() }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not load intelligence.");
      }

      setIntelligence(data.intelligence || []);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setIntelligenceLoading(false);
    }
  }

  // OPEN PREPARATION FORM
  function openPreparationForm(report) {
    setSelectedReport(report);

    setIntelligenceForm({
      threatTitle: report.category || "",
      sanitizedDescription: "",
      recommendedAction: ""
    });

    setMessage("");

    setTimeout(() => {
      document.getElementById("admin-intelligence-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);
  }

  // CLOSE PREPARATION FORM
  function closePreparationForm() {
    setSelectedReport(null);

    setIntelligenceForm({
      threatTitle: "",
      sanitizedDescription: "",
      recommendedAction: ""
    });
  }

  // PREPARE SANITIZED INTELLIGENCE
  async function prepareIntelligence(event) {
    event.preventDefault();

    if (!selectedReport) return;

    setProcessingId(selectedReport._id);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/intelligence-admin/prepare/${selectedReport._id}`,
        {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify(intelligenceForm)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not prepare intelligence.");
      }

      showMessage(data.message || "Intelligence prepared successfully.");

      closePreparationForm();

      await Promise.all([
        fetchIntelligence(),
        fetchReports()
      ]);
    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setProcessingId("");
    }
  }

  // APPROVE OR REJECT INTELLIGENCE
  async function reviewIntelligence(id, action) {
    const confirmed = window.confirm(
      `Are you sure you want to ${action} this intelligence?`
    );

    if (!confirmed) return;

    setProcessingId(id);
    setMessage("");

    try {
      const response = await fetch(
        `${API_URL}/intelligence-admin/${id}/${action}`,
        {
          method: "PATCH",
          headers: getHeaders(),
          body: JSON.stringify({})
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Could not ${action} intelligence.`
        );
      }

      showMessage(data.message || `Intelligence ${action} successful.`);

      // Refresh both lists after approval
      if (action === "approve") {
        await Promise.all([
          fetchIntelligence(),
          fetchReports()
        ]);
      } else {
        await fetchIntelligence();
      }

    } catch (error) {
      showMessage(error.message, "error");
    } finally {
      setProcessingId("");
    }
  }

  // CHANGE SECTION
  function changeSection(section) {
    setActiveSection(section);
    closePreparationForm();
    setMessage("");
  }

  // REFRESH ALL DATA
  async function refreshAll() {
    await Promise.all([
      fetchOrganizations(),
      fetchReports(),
      fetchIntelligence()
    ]);
  }

  // LOAD DATA
  useEffect(() => {
    if (token) {
      refreshAll();
    }
  }, [token]);

  return (
    <div className="admin-dashboard">

      {/* HEADER */}
      <div className="admin-heading">
        <p className="admin-eyebrow">VSURAKSHA ADMIN PANEL</p>
        <h1>Admin Dashboard</h1>

        <p>
          Manage organizations, review cyber threats and publish
          verified threat intelligence.
        </p>

        <button className="admin-refresh" onClick={refreshAll}>
          Refresh Dashboard
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="admin-overview-grid">

        <div className="admin-summary">
          <span>🏢</span>
          <h2>{organizations.length}</h2>
          <p>Pending Organizations</p>
        </div>

        <div className="admin-summary">
          <span>🛡️</span>
          <h2>{reports.length}</h2>
          <p>Active Threat Reports</p>
        </div>

        <div className="admin-summary">
          <span>📊</span>
          <h2>{intelligence.length}</h2>
          <p>Pending Intelligence</p>
        </div>

      </div>

      {/* NAVIGATION */}
      <div className="admin-navigation">

        <button
          className={activeSection === "organizations" ? "admin-active" : ""}
          onClick={() => changeSection("organizations")}
        >
          🏢 Organizations
        </button>

        <button
          className={activeSection === "reports" ? "admin-active" : ""}
          onClick={() => changeSection("reports")}
        >
          🛡️ Threat Reports
        </button>

        <button
          className={activeSection === "intelligence" ? "admin-active" : ""}
          onClick={() => changeSection("intelligence")}
        >
          📊 Threat Intelligence
        </button>

      </div>

      {/* MESSAGE */}
      {message && (
        <p className={messageType === "error" ? "admin-error" : "admin-success"}>
          {message}
        </p>
      )}

      {/* ORGANIZATIONS */}
      {activeSection === "organizations" && (
        <div className="admin-section">

          <div className="admin-section-heading">
            <h2>Organization Approval Requests</h2>
            <button onClick={fetchOrganizations}>Refresh</button>
          </div>

          {organizationLoading && <p>Loading organizations...</p>}

          {!organizationLoading && organizations.length === 0 && (
            <p className="admin-empty">No pending organization requests.</p>
          )}

          <div className="admin-organization-list">
            {organizations.map((organization) => (
              <article className="admin-organization-card" key={organization._id}>
                <h3>{organization.organizationName}</h3>

                <p><strong>Official Email:</strong> {organization.officialEmail}</p>
                <p><strong>Contact Person:</strong> {organization.contactPerson}</p>
                <p><strong>Phone:</strong> {organization.phone}</p>
                <p><strong>Business Type:</strong> {organization.businessType}</p>
                <p>
                  <strong>Email Verification:</strong>{" "}
                  {organization.emailVerified ? "Verified" : "Not Verified"}
                </p>
                <p><strong>Approval Status:</strong> {organization.approvalStatus}</p>

                <div className="admin-actions">
                  <button
                    className="admin-approve"
                    onClick={() => updateOrganization(organization._id, "approve")}
                    disabled={processingId === organization._id}
                  >
                    Approve
                  </button>

                  <button
                    className="admin-reject"
                    onClick={() => updateOrganization(organization._id, "reject")}
                    disabled={processingId === organization._id}
                  >
                    Reject
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* THREAT REPORTS */}
      {activeSection === "reports" && (
        <div className="admin-section">

          <div className="admin-section-heading">
            <h2>Organization Threat Reports</h2>
            <button onClick={fetchReports}>Refresh</button>
          </div>

          {reportsLoading && <p>Loading threat reports...</p>}

          {!reportsLoading && reports.length === 0 && (
            <p className="admin-empty">No active threat reports found.</p>
          )}

          <div className="admin-organization-list">
            {reports.map((report) => (
              <article className="admin-organization-card" key={report._id}>

                <h3>{report.category}</h3>

                <p>
                  <strong>Organization:</strong>{" "}
                  {report.organizationId?.organizationName || "Unknown"}
                </p>

                <p>
                  <strong>Reported By:</strong>{" "}
                  {report.user?.name || "Unknown"}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {report.user?.email || "Not available"}
                </p>

                <p><strong>Suspicious Content:</strong></p>
                <div className="admin-content-box">
                  {report.suspiciousContent}
                </div>

                <p><strong>Description:</strong></p>
                <div className="admin-content-box">
                  {report.description}
                </div>

                <p><strong>Status:</strong> {report.status}</p>

                <small>
                  Reported: {new Date(report.createdAt).toLocaleString()}
                </small>

                {report.status === "Pending" && (
                  <div className="admin-actions">
                    <button
                      className="admin-approve"
                      onClick={() => reviewReport(report._id, "accept")}
                      disabled={processingId === report._id}
                    >
                      Accept Report
                    </button>

                    <button
                      className="admin-reject"
                      onClick={() => reviewReport(report._id, "reject")}
                      disabled={processingId === report._id}
                    >
                      Reject Report
                    </button>
                  </div>
                )}

                {["Pending", "Under Review"].includes(report.status) && (
                  <div className="admin-actions">
                    <button
                      className="admin-prepare"
                      onClick={() => openPreparationForm(report)}
                    >
                      Prepare Intelligence
                    </button>
                  </div>
                )}

              </article>
            ))}
          </div>

          {/* PREPARATION FORM */}
          {selectedReport && (
            <div className="admin-form-container" id="admin-intelligence-form">

              <h2>Prepare Sanitized Threat Intelligence</h2>

              <p>
                <strong>Source Report:</strong> {selectedReport.category}
              </p>

              <p>
                Organization:{" "}
                {selectedReport.organizationId?.organizationName || "Unknown"}
              </p>

              <p>
                Remove personal information and sensitive details.
                Only prepare information suitable for public sharing.
              </p>

              <form onSubmit={prepareIntelligence}>

                <label htmlFor="threatTitle">Threat Title</label>
                <input
                  id="threatTitle"
                  type="text"
                  value={intelligenceForm.threatTitle}
                  onChange={(event) =>
                    setIntelligenceForm({
                      ...intelligenceForm,
                      threatTitle: event.target.value
                    })
                  }
                  placeholder="Enter threat title"
                  required
                />

                <label htmlFor="sanitizedDescription">
                  Sanitized Description
                </label>
                <textarea
                  id="sanitizedDescription"
                  value={intelligenceForm.sanitizedDescription}
                  onChange={(event) =>
                    setIntelligenceForm({
                      ...intelligenceForm,
                      sanitizedDescription: event.target.value
                    })
                  }
                  placeholder="Describe the threat without personal information"
                  rows={5}
                  required
                />

                <label htmlFor="recommendedAction">
                  Recommended Action
                </label>
                <textarea
                  id="recommendedAction"
                  value={intelligenceForm.recommendedAction}
                  onChange={(event) =>
                    setIntelligenceForm({
                      ...intelligenceForm,
                      recommendedAction: event.target.value
                    })
                  }
                  placeholder="Explain how users can stay safe"
                  rows={4}
                  required
                />

                <div className="admin-actions">
                  <button
                    type="submit"
                    className="admin-approve"
                    disabled={processingId === selectedReport._id}
                  >
                    {processingId === selectedReport._id
                      ? "Submitting..."
                      : "Submit for Approval"}
                  </button>

                  <button
                    type="button"
                    className="admin-reject"
                    onClick={closePreparationForm}
                    disabled={processingId === selectedReport._id}
                  >
                    Cancel
                  </button>
                </div>

              </form>
            </div>
          )}
        </div>
      )}

      {/* THREAT INTELLIGENCE */}
      {activeSection === "intelligence" && (
        <div className="admin-section">

          <div className="admin-section-heading">
            <h2>Pending Threat Intelligence</h2>
            <button onClick={fetchIntelligence}>Refresh</button>
          </div>

          {intelligenceLoading && <p>Loading pending intelligence...</p>}

          {!intelligenceLoading && intelligence.length === 0 && (
            <p className="admin-empty">No pending threat intelligence found.</p>
          )}

          <div className="admin-organization-list">
            {intelligence.map((item) => (
              <article className="admin-organization-card" key={item._id}>

                <h3>{item.threatTitle}</h3>

                <p><strong>Category:</strong> {item.category}</p>

                <p>
                  <strong>Organization:</strong>{" "}
                  {item.sourceReport?.organizationId?.organizationName || "Unknown"}
                </p>

                <p><strong>Sanitized Description:</strong></p>
                <div className="admin-content-box">
                  {item.sanitizedDescription}
                </div>

                <p><strong>Recommended Action:</strong></p>
                <div className="admin-content-box">
                  {item.recommendedAction}
                </div>

                <p>
                  <strong>Verification:</strong> {item.verificationStatus}
                </p>

                <div className="admin-actions">
                  <button
                    className="admin-approve"
                    onClick={() => reviewIntelligence(item._id, "approve")}
                    disabled={processingId === item._id}
                  >
                    {processingId === item._id
                      ? "Processing..."
                      : "Approve & Publish"}
                  </button>

                  <button
                    className="admin-reject"
                    onClick={() => reviewIntelligence(item._id, "reject")}
                    disabled={processingId === item._id}
                  >
                    Reject
                  </button>
                </div>

              </article>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
