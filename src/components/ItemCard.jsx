import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toggleSaveItem } from "../redux/itemSlice";
import { useToast } from "../context/ToastContext";

const categoryFallbacks = {
  Electronics: "https://images.unsplash.com/photo-1770292170233-5d9e235ec739?auto=format&fit=crop&w=600&q=80",
  Bags: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
  Stationery: "https://images.unsplash.com/photo-1757256137041-0aab889db199?auto=format&fit=crop&w=600&q=80",
  "ID Cards": "https://images.unsplash.com/photo-1671376354112-6de3d08b97af?auto=format&fit=crop&w=600&q=80",
  Books: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=600&q=80",
  Accessories: "https://images.unsplash.com/photo-1582150264904-e0bea5ef0ad1?auto=format&fit=crop&w=600&q=80",
  "Personal Items": "https://images.unsplash.com/photo-1612023395494-1c4050b68647?auto=format&fit=crop&w=600&q=80"
};

function ItemCard({ item }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const savedItemIds = useSelector((state) => state.items.savedItemIds);
  const isSaved = savedItemIds.includes(item.id);
  const [imgSrc, setImgSrc] = useState(
    item.image || categoryFallbacks[item.category] || categoryFallbacks["Personal Items"]
  );

  function handleSaveClick(e) {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleSaveItem(item.id));
    if (!isSaved) {
      toast.success(`Saved "${item.title}" to bookmarks.`);
    } else {
      toast.info(`Removed "${item.title}" from bookmarks.`);
    }
  }

  function handleImageError() {
    setImgSrc(categoryFallbacks[item.category] || categoryFallbacks["Personal Items"]);
  }

  const isReturned = item.status === "Returned";

  return (
    <article className={`item-card ${isReturned ? "item-returned" : ""}`}>
      <span className={`claim-tag ${isReturned ? "tag-returned" : ""}`}>
        {isReturned ? "RETURNED" : "FOUND"}
      </span>

      <button
        type="button"
        className={`save-button ${isSaved ? "saved" : ""}`}
        onClick={handleSaveClick}
        title={isSaved ? "Remove from saved items" : "Save this item"}
        aria-label="Save item"
      >
        {isSaved ? "♥" : "♡"}
      </button>

      <div className="item-card-image-wrap">
        <img
          className="item-card-image"
          src={imgSrc}
          alt={item.title}
          onError={handleImageError}
          loading="lazy"
        />
      </div>

      <div className="item-card-body">
        <div className="item-card-meta-top">
          <span className="item-card-category">{item.category}</span>
          <span className="item-condition-tag">{item.condition}</span>
        </div>

        <h3 className="item-card-title" title={item.title}>
          {item.title}
        </h3>

        <p className="item-card-meta">
          📍 {item.location} • 📅 {item.date}
        </p>

        <div className="item-card-status-row">
          <span
            className={`status-badge ${
              item.status === "Returned"
                ? "status-approved"
                : item.status === "Claimed"
                ? "status-verification"
                : "status-ready"
            }`}
          >
            {item.status || "Not Claimed"}
          </span>
        </div>

        <div className="item-card-actions">
          <Link to={`/item/${item.id}`} className="btn btn-outline">
            View Details
          </Link>
          {!isReturned ? (
            <Link to={`/claim/${item.id}`} className="btn btn-primary">
              Claim Item
            </Link>
          ) : (
            <span className="btn btn-disabled">Resolved</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default React.memo(ItemCard);