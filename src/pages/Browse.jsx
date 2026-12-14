import React, { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchItemsFromApi } from "../redux/itemSlice";
import ItemCard from "../components/ItemCard";
import "./Browse.css";

function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const searchInputRef = useRef(null);

  const items = useSelector((state) => state.items.items);
  const savedItemIds = useSelector((state) => state.items.savedItemIds);
  const loading = useSelector((state) => state.items.loading);
  const error = useSelector((state) => state.items.error);
  const lastSyncedAt = useSelector((state) => state.items.lastSyncedAt);

  useEffect(() => {
    if (!lastSyncedAt) {
      dispatch(fetchItemsFromApi());
    }
  }, [dispatch, lastSyncedAt]);

  const searchText = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || "All";
  const selectedStatus = searchParams.get("status") || "All";
  const selectedLocation = searchParams.get("location") || "All";
  const sortBy = searchParams.get("sort") || "newest";
  const viewSavedOnly = searchParams.get("view") === "saved";

  const categories = [
    "All",
    "Electronics",
    "Bags",
    "Stationery",
    "ID Cards",
    "Accessories",
    "Books",
    "Personal Items",
    "Other"
  ];

  const locations = useMemo(() => {
    return ["All", ...Array.from(new Set(items.map((i) => i.location))).filter(Boolean)];
  }, [items]);

  const statuses = ["All", "Not Claimed", "Claimed", "Returned"];

  function updateFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value && value !== "All" && value !== "") {
      nextParams.set(key, value);
    } else {
      nextParams.delete(key);
    }
    setSearchParams(nextParams);
  }

  function clearAllFilters() {
    setSearchParams(new URLSearchParams());
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }

  const filteredItems = useMemo(() => {
    return items
      .filter((item) => {
        if (viewSavedOnly && !savedItemIds.includes(item.id)) {
          return false;
        }

        const query = searchText.toLowerCase().trim();
        const matchesSearch =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.location.toLowerCase().includes(query);

        const matchesCategory =
          selectedCategory === "All" || item.category === selectedCategory;

        const matchesStatus =
          selectedStatus === "All" || item.status === selectedStatus;

        const matchesLocation =
          selectedLocation === "All" || item.location === selectedLocation;

        return matchesSearch && matchesCategory && matchesStatus && matchesLocation;
      })
      .sort((a, b) => {
        if (sortBy === "oldest") {
          return new Date(a.date) - new Date(b.date);
        }
        if (sortBy === "name") {
          return a.title.localeCompare(b.title);
        }

        return new Date(b.date) - new Date(a.date) || b.id - a.id;
      });
  }, [items, savedItemIds, searchText, selectedCategory, selectedStatus, selectedLocation, sortBy, viewSavedOnly]);

  return (
    <div className="container browse-page">
      <div className="browse-header-row">
        <div>
          <h1 className="section-title">
            {viewSavedOnly ? "My Saved Bookmarks" : "Browse Campus Items"}
          </h1>
          <p className="section-subtitle">
            {viewSavedOnly
              ? "Items you have bookmarked for quick tracking."
              : "Search, filter and locate lost belongings across campus facilities."}
          </p>
        </div>

        <div className="browse-header-actions">
          <button
            type="button"
            className="btn btn-outline sync-catalog-btn"
            onClick={() => dispatch(fetchItemsFromApi())}
            disabled={loading}
          >
            {loading ? "Syncing..." : "↻ Sync Catalog"}
          </button>

          <div className="browse-tab-toggle">
            <button
              type="button"
              className={`btn-tab ${!viewSavedOnly ? "active" : ""}`}
              onClick={() => updateFilter("view", "")}
            >
              All Items ({items.length})
            </button>
            <button
              type="button"
              className={`btn-tab ${viewSavedOnly ? "active" : ""}`}
              onClick={() => updateFilter("view", "saved")}
            >
              Saved Items ({savedItemIds.length})
            </button>
          </div>
        </div>
      </div>

      <div className="browse-filters">
        <div className="search-input-wrap">
          <span className="search-icon">🔍</span>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search by name, location, or keywords..."
            value={searchText}
            onChange={(e) => updateFilter("search", e.target.value)}
          />
          {searchText && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => updateFilter("search", "")}
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <select
          value={selectedCategory}
          onChange={(e) => updateFilter("category", e.target.value)}
          aria-label="Filter by category"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>

        <select
          value={selectedStatus}
          onChange={(e) => updateFilter("status", e.target.value)}
          aria-label="Filter by status"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === "All" ? "All Statuses" : status}
            </option>
          ))}
        </select>

        <select
          value={selectedLocation}
          onChange={(e) => updateFilter("location", e.target.value)}
          aria-label="Filter by location"
        >
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc === "All" ? "All Locations" : loc}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => updateFilter("sort", e.target.value)}
          aria-label="Sort items"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="oldest">Sort: Oldest First</option>
          <option value="name">Sort: Name (A-Z)</option>
        </select>

        <button
          type="button"
          className="btn btn-outline filter-clear-btn"
          onClick={clearAllFilters}
        >
          Reset Filters
        </button>
      </div>

      <div className="browse-chips-row">
        {categories.slice(0, 6).map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => updateFilter("category", cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="filter-result-bar">
        <span>
          Showing <strong>{filteredItems.length}</strong> {filteredItems.length === 1 ? "item" : "items"}
          {lastSyncedAt && <span className="synced-time-tag"> • Synced at {lastSyncedAt}</span>}
        </span>
        {(searchText || selectedCategory !== "All" || selectedStatus !== "All" || selectedLocation !== "All") && (
          <span className="active-filters-tag">
            Filters applied
          </span>
        )}
      </div>

      {error && (
        <div className="browse-error-banner" role="alert">
          <span>⚠️ {error}</span>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => dispatch(fetchItemsFromApi())}
          >
            Retry
          </button>
        </div>
      )}

      {loading && items.length === 0 ? (
        <div className="browse-loading-state" role="status">
          <div className="browse-loader-spinner" />
          <p>Loading campus catalog...</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="empty-claims">
          <div className="empty-icon">🔎</div>
          <h3>No matching campus items found</h3>
          <p>Try refining your search keyword or clearing active category filters.</p>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: "16px" }}
            onClick={clearAllFilters}
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="items-grid">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Browse;