import React, { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";
import CurrentWeather from "./components/CurrentWeather";
import ErrorState from "./components/ErrorState";
import HourlyForecast from "./components/HourlyForecast";
import LoadingState from "./components/LoadingState";
import { WeatherAtmosphere } from "./components/WeatherAnimations";
import WeatherDetails from "./components/WeatherDetails";
import WeatherNavbar from "./components/WeatherNavbar";
import WeatherSearch from "./components/WeatherSearch";
import WeeklyForecast from "./components/WeeklyForecast";
import { fetchWeatherForecast, reverseGeocode } from "./services/weatherService";
import {
  addRecentSearch,
  clearRecentSearches,
  DEFAULT_LOCATION,
  getFavorites,
  getLastLocation,
  getRecentSearches,
  getSavedUnit,
  isFavoriteLocation,
  removeFavoriteLocation,
  removeRecentSearch,
  saveLastLocation,
  saveUnit,
  toggleFavoriteLocation,
} from "./utils/weatherStorage";
import { getWeatherInfo } from "./utils/weatherUtils";

export default function App() {
  const [unit, setUnit] = useState(() => getSavedUnit());
  const [activeLocation, setActiveLocation] = useState(() => getLastLocation());
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [favorites, setFavorites] = useState(() => getFavorites());
  const [recentSearches, setRecentSearches] = useState(() => getRecentSearches());

  const [geoModalOpen, setGeoModalOpen] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState("");

  const abortRef = useRef(null);
  const weatherRef = useRef(null);

  useEffect(() => {
    weatherRef.current = weather;
  }, [weather]);

  const loadForecast = useCallback(async (locationToLoad, { manualRefresh = false } = {}) => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    if (manualRefresh && weatherRef.current) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setErrorMessage("");

    try {
      const payload = await fetchWeatherForecast(locationToLoad, controller.signal);
      setWeather(payload);
      setActiveLocation(payload.location);
      saveLastLocation(payload.location);
    } catch (err) {
      if (err?.name === "CanceledError" || err?.name === "AbortError") {
        return;
      }
      setErrorMessage(
        err?.message || "Unable to fetch weather data from Open-Meteo."
      );
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadForecast(activeLocation);
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
    // Initial load on mount using saved/default location
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectLocation = (location, { recordRecent = true } = {}) => {
    if (recordRecent) {
      setRecentSearches(addRecentSearch(location));
    }
    loadForecast(location);
  };

  const handleToggleUnit = (nextUnit) => {
    setUnit(nextUnit);
    saveUnit(nextUnit);
  };

  const handleToggleFavorite = (location) => {
    setFavorites(toggleFavoriteLocation(location));
  };

  const handleRemoveFavorite = (locationKey) => {
    setFavorites(removeFavoriteLocation(locationKey));
  };

  const handleRemoveRecent = (locationKey) => {
    setRecentSearches(removeRecentSearch(locationKey));
  };

  const handleClearRecents = () => {
    setRecentSearches(clearRecentSearches());
  };

  const handleOpenGeoPrompt = () => {
    setGeoError("");
    setGeoModalOpen(true);
  };

  const handleConfirmGeo = () => {
    if (!navigator.geolocation) {
      setGeoError("Geolocation is not supported by your browser.");
      return;
    }

    setGeoLoading(true);
    setGeoError("");

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const resolved = await reverseGeocode(latitude, longitude);
          setGeoModalOpen(false);
          setGeoLoading(false);
          handleSelectLocation(resolved, { recordRecent: true });
        } catch (err) {
          setGeoLoading(false);
          setGeoError("Could not resolve your city name. Please try searching manually.");
        }
      },
      (err) => {
        setGeoLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError("Location permission was denied. You can still search any city above.");
        } else if (err.code === err.TIMEOUT) {
          setGeoError("Location request timed out. Please try again.");
        } else {
          setGeoError("Unable to retrieve your current coordinates.");
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const atmosphereTheme = weather
    ? getWeatherInfo(weather.current.weatherCode, weather.current.isDay).theme
    : "night";

  const isCurrentFavorite = weather
    ? isFavoriteLocation(favorites, weather.location)
    : false;

  return (
    <div className="weather-shell">
      <WeatherAtmosphere theme={atmosphereTheme} />

      <WeatherNavbar
        onOpenGeoPrompt={handleOpenGeoPrompt}
        geoModalOpen={geoModalOpen}
        geoLoading={geoLoading}
        geoError={geoError}
        onConfirmGeo={handleConfirmGeo}
        onCloseGeoPrompt={() => {
          if (!geoLoading) {
            setGeoModalOpen(false);
            setGeoError("");
          }
        }}
      />

      <main className="weather-main">
        <WeatherSearch
          unit={unit}
          onToggleUnit={handleToggleUnit}
          onRefresh={() => loadForecast(activeLocation, { manualRefresh: true })}
          isRefreshing={isRefreshing}
          onSelectLocation={(loc) => handleSelectLocation(loc, { recordRecent: true })}
          favorites={favorites}
          recentSearches={recentSearches}
          activeLocation={activeLocation}
          onRemoveFavorite={handleRemoveFavorite}
          onRemoveRecent={handleRemoveRecent}
          onClearRecents={handleClearRecents}
        />

        {isLoading && !weather && <LoadingState />}

        {!isLoading && errorMessage && !weather && (
          <div className="dashboard-stack">
            <ErrorState
              message={errorMessage}
              onRetry={() => loadForecast(activeLocation)}
              onResetDefault={() => handleSelectLocation(DEFAULT_LOCATION, { recordRecent: false })}
            />
          </div>
        )}

        {weather && (
          <div className="dashboard-stack">
            {errorMessage && (
              <ErrorState
                message={errorMessage}
                onRetry={() => loadForecast(activeLocation, { manualRefresh: true })}
                onResetDefault={() =>
                  handleSelectLocation(DEFAULT_LOCATION, { recordRecent: false })
                }
              />
            )}

            <CurrentWeather
              weather={weather}
              unit={unit}
              isFavorite={isCurrentFavorite}
              onToggleFavorite={handleToggleFavorite}
            />

            <HourlyForecast hourly={weather.hourly} unit={unit} />

            <WeeklyForecast daily={weather.daily} unit={unit} />

            <WeatherDetails current={weather.current} unit={unit} />
          </div>
        )}
      </main>

      <footer className="weather-footer">
        <span>SkyPulse Weather</span>
        <span>Live forecasts &amp; geocoding powered by Open-Meteo</span>
      </footer>
    </div>
  );
}
