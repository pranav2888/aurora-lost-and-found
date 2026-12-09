import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleSaveItem } from "../redux/itemSlice";
import { useToast } from "../context/ToastContext";
import "./ItemDetails.css";

const categoryFallbacks = {
  Electronics: "https://images.unsplash.com/photo-1770292170233-5d9e235ec739?auto=format&fit=crop&w=600&q=80",
  Bags: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  Stationery: "https://images.unsplash.com/photo-1757256137041-0aab889db199?auto=format&fit=crop&w=600&q=80",
  "ID Cards": "https://images.unsplash.com/photo-1671376354112-6de3d08b97af?auto=format&fit=crop&w=600&q=80",
  Books: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80",
  Accessories: "https://images.unsplash.com/photo-1582150264904-e0bea5ef0ad1?auto=format&fit=crop&w=600&q=80",
  "Personal Items": "https://images.unsplash.com/photo-1612023395494-1c4050b68647?auto=format&fit=crop&w=600&q=80"
};

function ItemDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const toast = useToast();

  const items = useSelector((state) => state.items.items);
  const savedItemIds = useSelector((state) => state.items.savedItemIds);

  const item = items.find((i) => i.id === Number(id));
  const isSaved = item && savedItemIds.includes(item.id);

  const [imgSrc, setImgSrc] = useState(
    item?.image || (item ? categoryFallbacks[item.category] : "")
  );

  function handleSaveClick() {
    if (!item) return;
    dispatch(toggleSaveItem(item.id));
    if (!isSaved) {
      toast.success(`Saved "${item.title}" to bookmarks.`);
    } else {
      toast.info(`Removed "${item.title}" from bookmarks.`);
    }
  }

  function handleShare() {
    try {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Item URL copied to clipboard!");
    } catch {
      toast.info("Item URL: " + window.location.href);
    }
  }

  if (!item) {
    return (
      <div className="container details-page">
        <div className="empty-claims">
          <div className="empty-icon">🔍</div>
          <h2>Item Not Found</h2>
          <p>The requested campus lost & found record does not exist or may have been removed.</p>
          <Link to="/browse" className="btn btn-primary" style={{ marginTop: "16px" }}>
            Back to Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  const isReturned = item.status === "Returned";

  return (
    <div className="container details-page">
      <div className="details-grid">
        <div className="details-media-col">
          <div className="details-image-wrap">
            <img
              src={imgSrc || categoryFallbacks[item.category] || categoryFallbacks["Personal Items"]}
              alt={item.title}
              className="details-image"
              onError={() => setImgSrc(categoryFallbacks[item.category] || categoryFallbacks["Personal Items"])}
            />
            <button
              type="button"
              className={`save-button details-save ${isSaved ? "saved" : ""}`}
              onClick={handleSaveClick}
              title={isSaved ? "Remove from bookmarks" : "Save this item"}
            >
              {isSaved ? "♥ Saved" : "♡ Save"}
            </button>
          </div>

          <div className="details-share-strip">
            <button type="button" className="btn-share" onClick={handleShare}>
              🔗 Share Link
            </button>
            <span className="details-record-id">Record ID: #{item.id}</span>
          </div>
        </div>

        <div className="details-info-col">
          <div className="details-badge-row">
            <span className="item-card-category">{item.category}</span>
            <span className="item-condition-tag">Condition: {item.condition}</span>
            <span
              className={`status-badge ${
                isReturned ? "status-approved" : "status-ready"
              }`}
            >
              {item.status || "Not Claimed"}
            </span>
          </div>

          <h1 className="details-title">{item.title}</h1>

          <div className="details-location-date">
            <span>📍 Found at <strong>{item.location}</strong></span>
            <span>📅 Found on <strong>{item.date}</strong></span>
            {item.time && <span>⏰ Approx. {item.time}</span>}
          </div>

          <div className="details-section-block">
            <h3>Description</h3>
            <p className="details-description">{item.description}</p>
          </div>

          <div className="details-box">
            <h3>Public Verification Clues</h3>
            <p>{item.publicDetails || "No specific public hints released for this item."}</p>
          </div>

          <div className="details-cta-actions">
            {!isReturned ? (
              <Link to={`/claim/${item.id}`} className="btn btn-primary btn-large">
                Claim This Item
              </Link>
            ) : (
              <span className="btn btn-disabled btn-large">Item Returned to Owner</span>
            )}
            <Link to="/browse" className="btn btn-outline btn-large">
              Back to Browse
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetails;