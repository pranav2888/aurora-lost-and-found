import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useUser } from "../context/UserContext";
import "./MyClaims.css";

function MyReports() {
  const items = useSelector((state) => state.items.items);
  const { user } = useUser();
  const reports = items.filter((item) => item.createdBy === user?.email);

  return (
    <div className="container form-page">
      <div className="dashboard-header-block">
        <div>
          <h1 className="section-title">My Reported Items</h1>
          <p className="section-subtitle">
            Items you have found and logged in the campus directory. You can edit your submissions anytime.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Another Item
        </Link>
      </div>

      {reports.length === 0 ? (
        <div className="empty-claims">
          <div className="empty-icon">📦</div>
          <h3>You haven't reported any items yet</h3>
          <p>If you find misplaced student belongings on campus, report them here to help return them.</p>
          <Link to="/report" className="btn btn-primary" style={{ marginTop: "16px" }}>
            Report a Found Item
          </Link>
        </div>
      ) : (
        <div className="items-grid">
          {reports.map((item) => (
            <div className="item-card" key={item.id}>
              <div className="item-card-image-wrap">
                <img
                  className="item-card-image"
                  src={item.image}
                  alt={item.title}
                />
              </div>
              <div className="item-card-body">
                <div className="item-card-meta-top">
                  <span className="item-card-category">{item.category}</span>
                  <span className="item-condition-tag">{item.condition}</span>
                </div>
                <h3 className="item-card-title">{item.title}</h3>
                <p className="item-card-meta">📍 {item.location} • 📅 {item.date}</p>
                <div className="item-card-status-row">
                  <span
                    className={`status-badge ${
                      item.status === "Returned" ? "status-approved" : "status-ready"
                    }`}
                  >
                    {item.status || "Not Claimed"}
                  </span>
                </div>
                <div className="item-card-actions">
                  <Link to={`/item/${item.id}`} className="btn btn-outline">
                    View
                  </Link>
                  <Link to={`/edit-report/${item.id}`} className="btn btn-primary">
                    Edit Report
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyReports;