
import { useEffect, useState, useCallback, useRef } from "react";
import ThreatReport from "./ThreatReport";

const API_URL = "http://localhost:5000/api";

function EnterpriseWorkspace({ token }) {
  const [dashboard, setDashboard] = useState(null);
  const [reports, setReports] = useState([]);
  const [intelligence, setIntelligence] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [intelligenceLoading, setIntelligenceLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [reportsError, setReportsError] = useState("");
  const [intelligenceError, setIntelligenceError] = useState("");

  const [activeView, setActiveView] = useState("overview");

  const contentRef = useRef(null);

  // LOAD ORGANIZATION DATA
  const loadWorkspace = useCallback(async () => {
    if (!token) {
      setLoading(false);
      return;
    }

    setRefreshing(true);
    setMessage("");
    setReportsError("");

    try {
      const headers = {
        Authorization: `Bearer ${token}`
      };

      const [dashboardResponse, reportsResponse] = await Promise.all([
        fetch(`${API_URL}/organizations/dashboard`, { headers }),
        fetch(`${API_URL}/organizations/my-reports`, { headers })
      ]);

      const dashboardData = await dashboardResponse.json();
      const reportsData = await reportsResponse.json();

      if (!dashboardResponse.ok) {
        throw new Error(
          dashboardData.message || "Unable to load organization dashboard."
        );
      }

      setDashboard(dashboardData);

      if (!reportsResponse.ok) {
        setReportsError(
          reportsData.message || "Unable to load organization reports."
        );
      } else {
        setReports(
          Array.isArray(reportsData.reports)
            ? reportsData.reports
            : []
        );
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  // LOAD PUBLIC THREAT INTELLIGENCE
  const loadIntelligence = useCallback(async () => {
    setIntelligenceLoading(true);
    setIntelligenceError("");

    try {
      const response = await fetch(`${API_URL}/intelligence`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load threat intelligence."
        );
      }

      setIntelligence(
        Array.isArray(data.intelligence)
          ? data.intelligence
          : []
      );
    } catch (error) {
      setIntelligenceError(error.message);
    } finally {
      setIntelligenceLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWorkspace();
  }, [loadWorkspace]);

  // REFRESH INTELLIGENCE WHEN SECTION OPENS
  useEffect(() => {
    if (activeView === "intelligence") {
      loadIntelligence();
    }
  }, [activeView, loadIntelligence]);

  // SCROLL TO SELECTED SECTION
  useEffect(() => {
    if (activeView === "overview") return;

    const scrollTimer = setTimeout(() => {
      contentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 100);

    return () => clearTimeout(scrollTimer);
  }, [activeView]);

  function openView(view) {
    setActiveView(view);
  }

  // FILTER REPORTS
  const filteredReports = reports.filter((report) => {
    if (activeView === "pending") return report.status === "Pending";
    if (activeView === "review") return report.status === "Under Review";
    if (activeView === "resolved") return report.status === "Resolved";
    if (activeView === "rejected") return report.status === "Rejected";
    return true;
  });

  // REPORT CARD
  function ReportCard({ report }) {
    return (
      <article className="enterprise-report-card">
        <h3>{report.category}</h3>

        <p>
          <strong>Description:</strong> {report.description}
        </p>

        <p>
          <strong>Suspicious Content:</strong> {report.suspiciousContent}
        </p>

        <p>
          <strong>Submitted By:</strong>{" "}
          {report.user?.name || "Organization member"}
        </p>

        <p>
          <strong>Status:</strong>{" "}
          <span
            className={`enterprise-status status-${report.status
              ?.toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            {report.status}
          </span>
        </p>

        <small>
          Submitted: {new Date(report.createdAt).toLocaleString()}
        </small>
      </article>
    );
  }

  // LOADING
  if (loading) {
    return (
      <section className="enterprise-message">
        <h2>Loading Organization Workspace...</h2>
      </section>
    );
  }

  // ERROR
  if (message || !dashboard) {
    return (
      <section className="enterprise-message">
        <h2>Organization Dashboard Unavailable</h2>
        <p>{message || "Dashboard data could not be loaded."}</p>

        <button
          type="button"
          onClick={loadWorkspace}
          disabled={refreshing}
        >
          {refreshing ? "Loading..." : "Try Again"}
        </button>
      </section>
    );
  }

  const organization = dashboard.organization || {};
  const statistics = dashboard.statistics || {};

  return (
    <section className="enterprise-workspace">

      {/* ORGANIZATION DETAILS */}
      <div className="enterprise-header">
        <p className="section-label">ORGANIZATION WORKSPACE</p>

        <h2>{organization.organizationName}</h2>
        <p>{organization.businessType}</p>

        <p>
          Official Email: {organization.officialEmail}
        </p>

        <p>
          Approval Status: <strong>{organization.approvalStatus}</strong>
        </p>

        <button
          type="button"
          className="enterprise-refresh"
          onClick={loadWorkspace}
          disabled={refreshing}
        >
          {refreshing ? "Refreshing..." : "↻ Refresh Dashboard"}
        </button>
      </div>

      {/* STATISTICS */}
      <div className="enterprise-stats-grid">

        <button
          type="button"
          className="enterprise-stat-card"
          onClick={() => openView("reports")}
        >
          <span>📊</span>
          <h3>{statistics.totalReports ?? reports.length}</h3>
          <p>Total Reports</p>
          <small>Click to view reports →</small>
        </button>

        <button
          type="button"
          className="enterprise-stat-card"
          onClick={() => openView("pending")}
        >
          <span>⏳</span>
          <h3>{statistics.pendingReports ?? 0}</h3>
          <p>Pending Reports</p>
          <small>Click to view reports →</small>
        </button>

        <button
          type="button"
          className="enterprise-stat-card"
          onClick={() => openView("review")}
        >
          <span>🔎</span>
          <h3>{statistics.underReviewReports ?? 0}</h3>
          <p>Under Review</p>
          <small>Click to view reports →</small>
        </button>

        <button
          type="button"
          className="enterprise-stat-card"
          onClick={() => openView("resolved")}
        >
          <span>✅</span>
          <h3>{statistics.resolvedReports ?? 0}</h3>
          <p>Resolved Reports</p>
          <small>Click to view reports →</small>
        </button>
      </div>

      {/* NAVIGATION */}
      <div className="enterprise-navigation">

        <button
          type="button"
          className={activeView === "overview" ? "enterprise-active" : ""}
          onClick={() => openView("overview")}
        >
          🏠 Overview
        </button>

        <button
          type="button"
          className={activeView === "report-threat" ? "enterprise-active" : ""}
          onClick={() => openView("report-threat")}
        >
          📝 Report a Threat
        </button>

        <button
          type="button"
          className={
            ["reports", "pending", "review", "resolved", "rejected"].includes(activeView)
              ? "enterprise-active"
              : ""
          }
          onClick={() => openView("reports")}
        >
          📋 My Reports
        </button>

        <button
          type="button"
          className={activeView === "intelligence" ? "enterprise-active" : ""}
          onClick={() => openView("intelligence")}
        >
          🌍 Global Threat Intelligence
          <span className="enterprise-intelligence-count">
            {intelligence.length}
          </span>
        </button>
      </div>

      {/* OVERVIEW */}
      {activeView === "overview" && (
        <div className="enterprise-content">
          <h2>Organization Overview</h2>

          <p>
            Welcome to your private cybersecurity workspace.
          </p>

          <div className="enterprise-quick-actions">

            <button
              type="button"
              onClick={() => openView("report-threat")}
            >
              📝 Submit a New Threat Report
            </button>

            <button
              type="button"
              onClick={() => openView("reports")}
            >
              📋 View All My Reports
            </button>

            <button
              type="button"
              onClick={() => openView("intelligence")}
            >
              🌍 Explore Global Threat Intelligence
            </button>
          </div>

          <h2>Recent Private Reports</h2>

          {reportsError ? (
            <p>{reportsError}</p>
          ) : reports.length === 0 ? (
            <p>
              No reports have been submitted by your organization yet.
            </p>
          ) : (
            reports.slice(0, 5).map((report) => (
              <ReportCard key={report._id} report={report} />
            ))
          )}
        </div>
      )}

      {/* REPORT A THREAT */}
      {activeView === "report-threat" && (
        <div className="enterprise-content" ref={contentRef}>
          <h2>Submit Organization Threat Report</h2>

          <p>
            Report suspicious links, emails, messages and cyber activities.
          </p>

          <ThreatReport
            token={token}
            onReportSubmitted={loadWorkspace}
          />

          <button
            type="button"
            className="enterprise-back"
            onClick={loadWorkspace}
            disabled={refreshing}
          >
            ↻ Refresh Reports
          </button>

          <button
            type="button"
            className="enterprise-back"
            onClick={() => openView("overview")}
          >
            ← Back to Overview
          </button>
        </div>
      )}

      {/* MY REPORTS */}
      {[
        "reports",
        "pending",
        "review",
        "resolved",
        "rejected"
      ].includes(activeView) && (
        <div className="enterprise-content" ref={contentRef}>
          <h2>
            {activeView === "pending"
              ? "Pending Reports"
              : activeView === "review"
                ? "Reports Under Review"
                : activeView === "resolved"
                  ? "Resolved Reports"
                  : activeView === "rejected"
                    ? "Rejected Reports"
                    : "All Organization Reports"}
          </h2>

          <button
            type="button"
            className="enterprise-back"
            onClick={() => openView("overview")}
          >
            ← Back to Overview
          </button>

          {reportsError ? (
            <p>{reportsError}</p>
          ) : filteredReports.length === 0 ? (
            <p>No reports found in this section.</p>
          ) : (
            filteredReports.map((report) => (
              <ReportCard key={report._id} report={report} />
            ))
          )}
        </div>
      )}

      {/* GLOBAL THREAT INTELLIGENCE */}
      {activeView === "intelligence" && (
        <div className="enterprise-content" ref={contentRef}>

          <div className="enterprise-intelligence-header">
            <div>
              <p className="section-label">COMMUNITY CYBER DEFENCE</p>
              <h2>🌍 Global Threat Intelligence</h2>
              <p>
                Verified cyber threats shared securely across organizations.
                Reporting organization identities remain confidential.
              </p>
            </div>

            <button
              type="button"
              className="enterprise-refresh"
              onClick={loadIntelligence}
              disabled={intelligenceLoading}
            >
              {intelligenceLoading ? "Refreshing..." : "↻ Refresh Intelligence"}
            </button>
          </div>

          <div className="enterprise-intelligence-summary">
            <span>🛡️</span>
            <div>
              <h3>{intelligence.length}</h3>
              <p>Published Verified Threats</p>
            </div>
          </div>

          <button
            type="button"
            className="enterprise-back"
            onClick={() => openView("overview")}
          >
            ← Back to Overview
          </button>

          {intelligenceLoading ? (
            <div className="enterprise-message">
              <p>Loading verified threat intelligence...</p>
            </div>
          ) : intelligenceError ? (
            <div className="enterprise-message">
              <h3>Unable to Load Threat Intelligence</h3>
              <p>{intelligenceError}</p>

              <button
                type="button"
                onClick={loadIntelligence}
              >
                Try Again
              </button>
            </div>
          ) : intelligence.length === 0 ? (
            <div className="enterprise-message">
              <h3>No Published Threats Yet</h3>
              <p>
                No approved threat intelligence has been published yet.
                Please check again later.
              </p>
            </div>
          ) : (
            <div className="enterprise-intelligence-grid">
              {intelligence.map((item) => (
                <article
                  className="enterprise-report-card enterprise-intelligence-card"
                  key={item._id}
                >
                  <div className="enterprise-intelligence-card-top">
                    <span className="enterprise-intelligence-category">
                      {item.category}
                    </span>
                    <span className="enterprise-verified-label">
                      ✓ Verified
                    </span>
                  </div>

                  <h3>{item.threatTitle}</h3>

                  <p>{item.sanitizedDescription}</p>

                  <div className="enterprise-recommended-action">
                    <strong>🛡️ Recommended Action</strong>
                    <p>{item.recommendedAction}</p>
                  </div>

                  <small>
                    Published:{" "}
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : "Date unavailable"}
                  </small>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

    </section>
  );
}

export default EnterpriseWorkspace;
