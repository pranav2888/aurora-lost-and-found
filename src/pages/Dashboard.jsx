import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useUser } from "../context/UserContext";
import CampusDeskStatus from "../components/CampusDeskStatus";

function Dashboard() {
  const { user } = useUser();
  const items = useSelector((state) => state.items.items);
  const claims = useSelector((state) => state.claims.claims);
  const savedItemIds = useSelector((state) => state.items.savedItemIds);

  const myReports = items.filter((item) => item.createdBy === user?.email);
  const myClaims = claims.filter((claim) => claim.email === user?.email);
  const recentItems = items.slice(0, 4);

  return (
    <div className="container form-page">
      <div className="dashboard-header-block">
        <div>
          <h1 className="section-title">Campus Activity Dashboard</h1>
          <p className="section-subtitle">
            Welcome back, <strong>{user?.name}</strong>. Here is your current lost-and-found summary.
          </p>
        </div>
        <div className="dashboard-quick-actions">
          <Link to="/report" className="btn btn-primary">
            + Report Item
          </Link>
          <Link to="/browse" className="btn btn-outline">
            Browse All
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <strong>{items.length}</strong>
          <span>Total Catalog Items</span>
        </div>
        <div className="stat-card">
          <strong>{myReports.length}</strong>
          <span>My Reported Items</span>
        </div>
        <div className="stat-card">
          <strong>{myClaims.length}</strong>
          <span>My Claims</span>
        </div>
        <div className="stat-card">
          <strong>{savedItemIds.length}</strong>
          <span>Saved Bookmarks</span>
        </div>
      </div>

      <CampusDeskStatus />

      <div className="dashboard-columns-grid">
        <div className="dashboard-section-col">
          <div className="section-header-row" style={{ marginBottom: "16px" }}>
            <h3>Recently Registered Items</h3>
            <Link to="/browse" className="section-link-more">
              View All →
            </Link>
          </div>
          <div className="dashboard-recent-list">
            {recentItems.map((item) => (
              <Link
                to={`/item/${item.id}`}
                key={item.id}
                className="dashboard-mini-card"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="mini-card-thumb"
                />
                <div className="mini-card-details">
                  <span className="item-card-category">{item.category}</span>
                  <h4>{item.title}</h4>
                  <p>📍 {item.location} • 📅 {item.date}</p>
                </div>
                <span className="mini-card-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="dashboard-section-col">
          <div className="section-header-row" style={{ marginBottom: "16px" }}>
            <h3>My Active Claims</h3>
            <Link to="/my-claims" className="section-link-more">
              Manage Claims →
            </Link>
          </div>
          {myClaims.length === 0 ? (
            <div className="dashboard-empty-box">
              <p>You have not submitted any claims yet.</p>
              <Link to="/browse" className="btn btn-outline" style={{ marginTop: "10px" }}>
                Browse Items to Claim
              </Link>
            </div>
          ) : (
            <div className="dashboard-recent-list">
              {myClaims.slice(0, 3).map((claim) => (
                <div key={claim.claimId} className="dashboard-mini-claim">
                  <div className="mini-claim-header">
                    <strong>{claim.itemTitle}</strong>
                    <span
                      className={`status-badge ${
                        claim.status === "Approved"
                          ? "status-approved"
                          : claim.status === "Ready for Collection"
                          ? "status-ready"
                          : "status-verification"
                      }`}
                    >
                      {claim.status}
                    </span>
                  </div>
                  <p className="mini-claim-date">Claim #{claim.claimId} • {claim.submittedDate}</p>
                  <p className="mini-claim-desc">{claim.description}</p>
                  <Link to={`/edit-claim/${claim.claimId}`} className="btn-link">
                    Edit Verification Details →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;