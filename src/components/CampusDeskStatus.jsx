import React, { useState, useEffect, useCallback } from "react";
import { fetchHelpDeskWeather } from "../services/campusApi";
import "./CampusDeskStatus.css";

function CampusDeskStatus() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadWeather = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchHelpDeskWeather(signal);
      setWeather(data);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "Unable to fetch campus advisory.");
      }
    } finally {
      if (!signal || !signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadWeather(controller.signal);
    return () => controller.abort();
  }, [loadWeather]);

  return (
    <section className="desk-status-card" aria-label="Campus Help Desk Advisory">
      <div className="desk-status-left">
        <span className="desk-status-pill">Admin Block • Help Desk Live</span>
        <h3>Campus Security Desk & Collection Advisory</h3>
        <p>
          Mon–Sat, 9:00 AM – 5:30 PM at Admin Block Ground Floor. Bring your College ID Card
          and Claim Reference Slip to inspect or collect approved items.
        </p>
      </div>

      <div className="desk-status-right">
        {loading && (
          <div className="desk-api-box">
            <span className="desk-api-spinner" aria-hidden="true" />
            <span>Checking campus weather...</span>
          </div>
        )}

        {!loading && error && (
          <div className="desk-api-box desk-api-error">
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-outline desk-retry-btn"
              onClick={() => loadWeather()}
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && !weather && (
          <div className="desk-api-box">
            <span>Live weather advisory unavailable right now.</span>
          </div>
        )}

        {!loading && !error && weather && (
          <div className="desk-api-box desk-api-success">
            <div className="desk-weather-temp">
              <strong>{weather.temperature}°C</strong>
              <span>{weather.weatherLabel}</span>
            </div>
            <div className="desk-weather-meta">
              <span>Wind: {weather.windspeed} km/h</span>
              <button
                type="button"
                className="desk-refresh-link"
                onClick={() => loadWeather()}
              >
                Refresh
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CampusDeskStatus;
