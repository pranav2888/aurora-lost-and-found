import { fetchCampusItems, fetchHelpDeskWeather } from "./campusApi";

describe("campusApi service", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  test("fetchCampusItems returns array of items when response is ok", async () => {
    const mockItems = [{ id: 1, title: "Black Leather Wallet" }];
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => mockItems
    });

    const result = await fetchCampusItems();
    expect(global.fetch).toHaveBeenCalledWith("/data/campusItems.json", { signal: undefined });
    expect(result).toEqual(mockItems);
  });

  test("fetchCampusItems throws error when HTTP status is not ok", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500
    });

    await expect(fetchCampusItems()).rejects.toThrow("Unable to load catalog (HTTP 500)");
  });

  test("fetchHelpDeskWeather parses weather details cleanly", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        current_weather: {
          temperature: 24.5,
          windspeed: 8.2,
          is_day: 1,
          weathercode: 1,
          time: "2026-12-14T10:00"
        }
      })
    });

    const weather = await fetchHelpDeskWeather();
    expect(weather).toEqual({
      temperature: 24.5,
      windspeed: 8.2,
      isDay: true,
      weatherLabel: "Mainly Clear",
      updatedAt: "2026-12-14T10:00"
    });
  });

  test("fetchHelpDeskWeather returns null when current_weather is missing", async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({})
    });

    const weather = await fetchHelpDeskWeather();
    expect(weather).toBeNull();
  });
});
