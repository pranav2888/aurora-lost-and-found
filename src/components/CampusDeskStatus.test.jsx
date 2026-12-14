import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CampusDeskStatus from "./CampusDeskStatus";
import * as campusApi from "../services/campusApi";

describe("CampusDeskStatus REST API states", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("renders loading state and then live weather on success", async () => {
    jest.spyOn(campusApi, "fetchHelpDeskWeather").mockResolvedValueOnce({
      temperature: 26,
      windspeed: 6,
      isDay: true,
      weatherLabel: "Clear Sky",
      updatedAt: "2026-12-14T11:00"
    });

    render(<CampusDeskStatus />);

    expect(screen.getByText(/Checking campus weather/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("26°C")).toBeInTheDocument();
    });
    expect(screen.getByText("Clear Sky")).toBeInTheDocument();
  });

  test("renders error state and retries when Retry is clicked", async () => {
    const spy = jest
      .spyOn(campusApi, "fetchHelpDeskWeather")
      .mockRejectedValueOnce(new Error("Weather service unavailable"))
      .mockResolvedValueOnce({
        temperature: 22,
        windspeed: 5,
        isDay: true,
        weatherLabel: "Partly Cloudy",
        updatedAt: "2026-12-14T11:05"
      });

    render(<CampusDeskStatus />);

    await waitFor(() => {
      expect(screen.getByText("Weather service unavailable")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    await waitFor(() => {
      expect(screen.getByText("22°C")).toBeInTheDocument();
    });
    expect(spy).toHaveBeenCalledTimes(2);
  });

  test("renders empty message when weather response is null", async () => {
    jest.spyOn(campusApi, "fetchHelpDeskWeather").mockResolvedValueOnce(null);

    render(<CampusDeskStatus />);

    await waitFor(() => {
      expect(
        screen.getByText(/Live weather advisory unavailable right now/i)
      ).toBeInTheDocument();
    });
  });
});
