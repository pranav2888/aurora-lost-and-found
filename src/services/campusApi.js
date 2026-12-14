const WEATHER_CODE_LABELS = {
  0: "Clear Sky",
  1: "Mainly Clear",
  2: "Partly Cloudy",
  3: "Overcast",
  45: "Foggy",
  48: "Foggy",
  51: "Light Drizzle",
  53: "Moderate Drizzle",
  61: "Light Rain",
  63: "Moderate Rain",
  65: "Heavy Rain",
  80: "Rain Showers",
  95: "Thunderstorm"
};

function getWeatherLabel(code) {
  return WEATHER_CODE_LABELS[code] || "Campus Fair Weather";
}

export async function fetchCampusItems(signal) {
  const response = await fetch("/data/campusItems.json", { signal });

  if (!response.ok) {
    throw new Error(`Unable to load catalog (HTTP ${response.status})`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid catalog response format.");
  }

  return data;
}

export async function fetchHelpDeskWeather(signal) {
  const url =
    "https://api.open-meteo.com/v1/forecast?latitude=30.5161&longitude=76.6598&current_weather=true";

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Weather service error (HTTP ${response.status})`);
  }

  const data = await response.json();
  const current = data?.current_weather;

  if (!current || typeof current.temperature !== "number") {
    return null;
  }

  return {
    temperature: current.temperature,
    windspeed: current.windspeed,
    isDay: current.is_day === 1,
    weatherLabel: getWeatherLabel(current.weathercode),
    updatedAt: current.time
  };
}
