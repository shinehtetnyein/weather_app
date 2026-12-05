import axios from "axios";
import { getLocationKey } from "../utils/weatherUtils";

const forecastApi = axios.create({
  baseURL: "https://api.open-meteo.com/v1",
  timeout: 12000,
});

const geocodingApi = axios.create({
  baseURL: "https://geocoding-api.open-meteo.com/v1",
  timeout: 10000,
});

export async function searchLocations(query, signal) {
  const trimmed = (query || "").trim();
  if (trimmed.length < 2) {
    return [];
  }

  const response = await geocodingApi.get("/search", {
    params: {
      name: trimmed,
      count: 6,
      language: "en",
      format: "json",
    },
    signal,
  });

  const results = response?.data?.results;
  if (!Array.isArray(results)) {
    return [];
  }

  return results.map((item) => ({
    key: getLocationKey({ latitude: item.latitude, longitude: item.longitude }),
    name: item.name,
    region: item.admin1 || "",
    country: item.country || item.country_code || "",
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone || "auto",
  }));
}

export async function reverseGeocode(latitude, longitude, signal) {
  try {
    const response = await axios.get(
      "https://api.bigdatacloud.net/data/reverse-geocode-client",
      {
        params: {
          latitude,
          longitude,
          localityLanguage: "en",
        },
        timeout: 8000,
        signal,
      }
    );

    const data = response?.data || {};
    const name =
      data.city ||
      data.locality ||
      data.principalSubdivision ||
      "Current Location";
    const region = data.principalSubdivision || "";
    const country = data.countryName || "";

    return {
      key: getLocationKey({ latitude, longitude }),
      name,
      region: region === name ? "" : region,
      country,
      latitude,
      longitude,
      timezone: "auto",
    };
  } catch (err) {
    if (axios.isCancel(err) || err?.name === "CanceledError") {
      throw err;
    }
    return {
      key: getLocationKey({ latitude, longitude }),
      name: "Current Location",
      region: "",
      country: `${latitude.toFixed(2)}°, ${longitude.toFixed(2)}°`,
      latitude,
      longitude,
      timezone: "auto",
    };
  }
}

export async function fetchWeatherForecast(location, signal) {
  if (
    !location ||
    typeof location.latitude !== "number" ||
    typeof location.longitude !== "number"
  ) {
    throw new Error("Invalid location coordinates.");
  }

  const response = await forecastApi.get("/forecast", {
    params: {
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: "auto",
      forecast_days: 7,
      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "is_day",
        "precipitation",
        "weather_code",
        "cloud_cover",
        "surface_pressure",
        "wind_speed_10m",
        "wind_direction_10m",
      ].join(","),
      hourly: [
        "temperature_2m",
        "precipitation_probability",
        "weather_code",
        "wind_speed_10m",
        "wind_direction_10m",
        "visibility",
        "uv_index",
        "is_day",
      ].join(","),
      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "sunrise",
        "sunset",
        "uv_index_max",
        "precipitation_probability_max",
      ].join(","),
    },
    signal,
  });

  const data = response?.data;
  if (!data || !data.current || !data.hourly || !data.daily) {
    throw new Error("Incomplete weather data received from Open-Meteo.");
  }

  const { current, hourly, daily } = data;
  const hourlyTimes = Array.isArray(hourly.time) ? hourly.time : [];

  // Match the current local hour prefix (YYYY-MM-DDTHH) to align hourly timeline & hourly-only telemetry
  const currentHourPrefix =
    typeof current.time === "string" ? current.time.slice(0, 13) : "";
  let startIndex = hourlyTimes.findIndex((t) =>
    typeof t === "string" && currentHourPrefix ? t.startsWith(currentHourPrefix) : false
  );
  if (startIndex < 0) startIndex = 0;

  const hourlySlice = [];
  for (let i = startIndex; i < Math.min(startIndex + 24, hourlyTimes.length); i += 1) {
    hourlySlice.push({
      timeIso: hourlyTimes[i],
      isCurrentHour: i === startIndex,
      temperatureC: hourly.temperature_2m?.[i] ?? null,
      precipProbabilityPct: hourly.precipitation_probability?.[i] ?? null,
      weatherCode: hourly.weather_code?.[i] ?? current.weather_code,
      windSpeedKmh: hourly.wind_speed_10m?.[i] ?? null,
      windDirectionDeg: hourly.wind_direction_10m?.[i] ?? null,
      isDay: hourly.is_day?.[i] !== undefined ? Boolean(hourly.is_day[i]) : Boolean(current.is_day),
    });
  }

  const dailyTimes = Array.isArray(daily.time) ? daily.time : [];
  const dailyList = dailyTimes.map((dateIso, idx) => ({
    dateIso,
    weatherCode: daily.weather_code?.[idx] ?? 0,
    tempMinC: daily.temperature_2m_min?.[idx] ?? null,
    tempMaxC: daily.temperature_2m_max?.[idx] ?? null,
    precipProbabilityMaxPct: daily.precipitation_probability_max?.[idx] ?? null,
    sunriseIso: daily.sunrise?.[idx] ?? null,
    sunsetIso: daily.sunset?.[idx] ?? null,
    uvIndexMax: daily.uv_index_max?.[idx] ?? null,
  }));

  const currentVisibility = hourly.visibility?.[startIndex] ?? null;
  const currentUvIndex = hourly.uv_index?.[startIndex] ?? dailyList[0]?.uvIndexMax ?? null;

  return {
    location: {
      ...location,
      timezone: data.timezone || location.timezone || "UTC",
    },
    current: {
      temperatureC: current.temperature_2m ?? null,
      apparentTemperatureC: current.apparent_temperature ?? null,
      humidity: current.relative_humidity_2m ?? null,
      windSpeedKmh: current.wind_speed_10m ?? null,
      windDirectionDeg: current.wind_direction_10m ?? null,
      visibilityMeters: currentVisibility,
      uvIndex: currentUvIndex,
      pressureHpa: current.surface_pressure ?? null,
      cloudCoverPct: current.cloud_cover ?? null,
      precipitationMm: current.precipitation ?? null,
      sunriseIso: dailyList[0]?.sunriseIso ?? null,
      sunsetIso: dailyList[0]?.sunsetIso ?? null,
      tempMinC: dailyList[0]?.tempMinC ?? null,
      tempMaxC: dailyList[0]?.tempMaxC ?? null,
      weatherCode: current.weather_code ?? 0,
      isDay: Boolean(current.is_day),
      timeIso: current.time,
      fetchedAt: Date.now(),
    },
    hourly: hourlySlice,
    daily: dailyList,
  };
}
