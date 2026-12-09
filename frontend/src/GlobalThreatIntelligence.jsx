
import { useEffect, useMemo, useState } from "react";
import "./GlobalThreatIntelligence.css";

const API_URL = "http://localhost:5000/api";

function GlobalThreatIntelligence() {
  const [intelligence, setIntelligence] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const fetchIntelligence = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/intelligence`);
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load threat intelligence.");
      }

      setIntelligence(Array.isArray(data.intelligence) ? data.intelligence : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIntelligence();
  }, []);

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(intelligence.map((item) => item.category).filter(Boolean))
    ];
  }, [intelligence]);

  const filteredIntelligence = useMemo(() => {
    return intelligence.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        (item.threatTitle || "").toLowerCase().includes(searchText) ||
        (item.sanitizedDescription || "").toLowerCase().includes(searchText) ||
        (item.category || "").toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [intelligence, search, selectedCategory]);

  const categoryCount = new Set(
    intelligence.map((item) => item.category)
  ).size;

  return (
    <div className="gti-container">
      <div className="gti-header">
        <div>
          <span className="gti-eyebrow">VSURAKSHA SECURITY NETWORK</span>
          <h1>Global Threat Intelligence</h1>
          <p>
            Discover verified cyber threats and security recommendations
            shared through our trusted intelligence network.
          </p>
        </div>

        <button className="gti-refresh" onClick={fetchIntelligence}>
          ↻ Refresh Intelligence
        </button>
      </div>

      <div className="gti-privacy">
        <span>🛡️</span>
        <div>
          <strong>Privacy-Protected Intelligence</strong>
          <p>
            Only approved and sanitized threat information is displayed.
            Reporting organizations and individuals remain anonymous.
          </p>
        </div>
      </div>

      <div className="gti-stats">
        <div className="gti-stat-card">
          <span>Published Threats</span>
          <h2>{intelligence.length}</h2>
          <small>Verified intelligence records</small>
        </div>

        <div className="gti-stat-card">
          <span>Threat Categories</span>
          <h2>{categoryCount}</h2>
          <small>Different threat classifications</small>
        </div>

        <div className="gti-stat-card">
          <span>Visible Results</span>
          <h2>{filteredIntelligence.length}</h2>
          <small>Matching your filters</small>
        </div>
      </div>

      <div className="gti-controls">
        <input
          type="text"
          placeholder="Search threats, descriptions or categories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      <div className="gti-section-heading">
        <div>
          <h2>Verified Threat Reports</h2>
          <p>Latest approved intelligence shared with the network</p>
        </div>
      </div>

      {loading ? (
        <div className="gti-message">Loading threat intelligence...</div>
      ) : error ? (
        <div className="gti-error">
          <p>{error}</p>
          <button onClick={fetchIntelligence}>Try Again</button>
        </div>
      ) : filteredIntelligence.length === 0 ? (
        <div className="gti-empty">
          <span>🔍</span>
          <h3>No Threat Intelligence Found</h3>
          <p>
            {intelligence.length === 0
              ? "No approved threats have been published yet."
              : "Try changing your search or category filter."}
          </p>
        </div>
      ) : (
        <div className="gti-grid">
          {filteredIntelligence.map((item) => (
            <article className="gti-threat-card" key={item._id}>
              <div className="gti-card-top">
                <span className="gti-category">{item.category}</span>
                <span className="gti-verified">✓ Verified</span>
              </div>

              <h3>{item.threatTitle}</h3>

              <p className="gti-description">
                {item.sanitizedDescription}
              </p>

              <div className="gti-recommendation">
                <strong>Recommended Security Action</strong>
                <p>{item.recommendedAction}</p>
              </div>

              <div className="gti-card-footer">
                <span>🛡️ Anonymous Intelligence</span>
                <span>
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString()
                    : ""}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="gti-footer">
        <span>VSURAKSHA</span>
        <p>Building a safer digital world through shared cyber intelligence.</p>
      </div>
    </div>
  );
}

export default GlobalThreatIntelligence;
