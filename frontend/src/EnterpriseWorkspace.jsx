
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api";

function EnterpriseWorkspace({ token }) {
  const [dashboard, setDashboard] = useState(null);
  const [reports, setReports] = useState([]);
  const [intelligence, setIntelligence] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadWorkspace() {
      setLoading(true);
      setMessage("");

      try {
        const headers = {
          Authorization: `Bearer ${token}`
        };

        const [dashboardResponse, reportsResponse, intelligenceResponse] =
          await Promise.all([
            fetch(`${API_URL}/organizations/dashboard`, { headers }),
            fetch(`${API_URL}/organizations/my-reports`, { headers }),
            fetch(`${API_URL}/intelligence`)
          ]);

        const dashboardData = await dashboardResponse.json();
        const reportsData = await reportsResponse.json();
        const intelligenceData = await intelligenceResponse.json();

        if (!dashboardResponse.ok) {
          throw new Error(
            dashboardData.message || "Could not load organization dashboard."
          );
        }

        if (!reportsResponse.ok) {
          throw new Error(
            reportsData.message || "Could not load organization reports."
          );
        }

        if (!intelligenceResponse.ok) {
          throw new Error(
            intelligenceData.message || "Could not load threat intelligence."
          );
        }

        setDashboard(dashboardData);
        setReports(reportsData.reports || []);
        setIntelligence(intelligenceData.intelligence || []);

      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      loadWorkspace();
    }
  }, [token]);

  if (loading) {
    return <p>Loading Enterprise Workspace...</p>;
  }

  if (message) {
    return <p className="report-message">{message}</p>;
  }

  if (!dashboard) {
    return <p>Organization dashboard is unavailable.</p>;
  }

  const { organization, statistics, recentReports } = dashboard;

  return (
    <section className="enterprise-workspace">
      <div className="dashboard-heading">
        <p className="section-label">ENTERPRISE WORKSPACE</p>
        <h2>{organization.organizationName}</h2>
        <p>{organization.businessType}</p>
        <p>
          Official email: {organization.officialEmail}
        </p>
        <p>
          Approval status: <strong>{organization.approvalStatus}</strong>
        </p>
      </div>

      <div className="dashboard-grid">
        <article className="dashboard-card">
          <span>📊</span>
          <h3>{statistics.totalReports}</h3>
          <p>Total Reports</p>
        </article>

        <article className="dashboard-card">
          <span>⏳</span>
          <h3>{statistics.pendingReports}</h3>
          <p>Pending Reports</p>
        </article>

        <article className="dashboard-card">
          <span>🔎</span>
          <h3>{statistics.underReviewReports}</h3>
          <p>Under Review</p>
        </article>

        <article className="dashboard-card">
          <span>✅</span>
          <h3>{statistics.resolvedReports}</h3>
          <p>Resolved Reports</p>
        </article>
      </div>

      <section className="report-section">
        <h2>Recent Private Reports</h2>

        {recentReports.length === 0 ? (
          <p>No reports have been submitted by your organization yet.</p>
        ) : (
          recentReports.map((report) => (
            <article className="community-card" key={report._id}>
              <h3>{report.category}</h3>
              <p>{report.description}</p>
              <p>
                <strong>Status:</strong> {report.status}
              </p>
              <small>
                {new Date(report.createdAt).toLocaleString()}
              </small>
            </article>
          ))
        )}
      </section>

      <section className="report-section">
        <h2>All Organization Reports</h2>

        {reports.length === 0 ? (
          <p>No organization reports available.</p>
        ) : (
          reports.map((report) => (
            <article className="community-card" key={report._id}>
              <h3>{report.category}</h3>
              <p>{report.description}</p>
              <p>
                <strong>Submitted by:</strong>{" "}
                {report.user?.name || "Organization member"}
              </p>
              <p>
                <strong>Status:</strong> {report.status}
              </p>
              <small>
                {new Date(report.createdAt).toLocaleString()}
              </small>
            </article>
          ))
        )}
      </section>

      <section className="report-section">
        <h2>Verified Threat Intelligence</h2>
        <p>
          Publicly approved threat information shared by VSURAKSHA.
        </p>

        {intelligence.length === 0 ? (
          <p>No approved intelligence has been published yet.</p>
        ) : (
          intelligence.map((item) => (
            <article className="community-card" key={item._id}>
              <h3>{item.threatTitle}</h3>
              <p>
                <strong>Category:</strong> {item.category}
              </p>
              <p>{item.sanitizedDescription}</p>
              <p>
                <strong>Recommended action:</strong>{" "}
                {item.recommendedAction}
              </p>
            </article>
          ))
        )}
      </section>
    </section>
  );
}

export default EnterpriseWorkspace;
