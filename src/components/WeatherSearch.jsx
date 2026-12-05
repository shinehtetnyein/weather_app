import React, { useEffect, useRef, useState } from "react";
import { LuRefreshCw, LuSearch, LuX } from "react-icons/lu";
import { searchLocations } from "../services/weatherService";
import FavoriteLocations from "./FavoriteLocations";

export default function WeatherSearch({
  unit,
  onToggleUnit,
  onRefresh,
  isRefreshing,
  onSelectLocation,
  favorites,
  recentSearches,
  activeLocation,
  onRemoveFavorite,
  onRemoveRecent,
  onClearRecents,
}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchStatus, setSearchStatus] = useState("idle"); // idle | loading | no-results | error
  const [searchError, setSearchError] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const abortRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setDropdownOpen(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      if (abortRef.current) abortRef.current.abort();
      setSuggestions([]);
      setSearchStatus("idle");
      setSearchError("");
      setHighlightedIndex(-1);
      return undefined;
    }

    const timer = setTimeout(async () => {
      if (abortRef.current) abortRef.current.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setSearchStatus("loading");
      setSearchError("");
      setDropdownOpen(true);

      try {
        const results = await searchLocations(trimmed, controller.signal);
        setSuggestions(results);
        setHighlightedIndex(results.length > 0 ? 0 : -1);
        setSearchStatus(results.length === 0 ? "no-results" : "idle");
      } catch (err) {
        if (err?.name === "CanceledError" || err?.name === "AbortError") {
          return;
        }
        setSuggestions([]);
        setSearchStatus("error");
        setSearchError("Could not look up cities. Please try again.");
      }
    }, 280);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const chooseLocation = (location) => {
    setDropdownOpen(false);
    setHighlightedIndex(-1);
    setQuery("");
    setSuggestions([]);
    setSearchStatus("idle");
    onSelectLocation(location);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    if (dropdownOpen && highlightedIndex >= 0 && suggestions[highlightedIndex]) {
      chooseLocation(suggestions[highlightedIndex]);
      return;
    }

    if (suggestions.length > 0) {
      chooseLocation(suggestions[0]);
      return;
    }

    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setSearchStatus("loading");
    setSearchError("");
    setDropdownOpen(true);

    try {
      const results = await searchLocations(trimmed, controller.signal);
      if (results.length > 0) {
        chooseLocation(results[0]);
      } else {
        setSuggestions([]);
        setSearchStatus("no-results");
      }
    } catch (err) {
      if (err?.name === "CanceledError" || err?.name === "AbortError") {
        return;
      }
      setSearchStatus("error");
      setSearchError("Search request failed. Please try again.");
    }
  };

  const handleKeyDown = (event) => {
    if (!dropdownOpen || suggestions.length === 0) {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        prev <= 0 ? suggestions.length - 1 : prev - 1
      );
    } else if (event.key === "Escape") {
      setDropdownOpen(false);
      setHighlightedIndex(-1);
    }
  };

  const handleClear = () => {
    if (abortRef.current) abortRef.current.abort();
    setQuery("");
    setSuggestions([]);
    setDropdownOpen(false);
    setSearchStatus("idle");
    setSearchError("");
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <section className="workspace-toolbar" aria-label="Search and preferences">
      <div className="search-controls-row">
        <div className="search-box-wrap" ref={containerRef}>
          <form className="search-input-shell" onSubmit={handleSubmit} role="search">
            <LuSearch size={18} className="search-icon" aria-hidden="true" />
            <input
              ref={inputRef}
              type="text"
              className="search-input"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim().length >= 2) {
                  setDropdownOpen(true);
                }
              }}
              onFocus={() => {
                if (
                  suggestions.length > 0 ||
                  searchStatus === "no-results" ||
                  searchStatus === "error"
                ) {
                  setDropdownOpen(true);
                }
              }}
              onKeyDown={handleKeyDown}
              placeholder="Search city or region (e.g. Tokyo, London, Yangon)..."
              aria-label="Search city"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={dropdownOpen}
              aria-controls="city-search-listbox"
              aria-activedescendant={
                highlightedIndex >= 0
                  ? `city-option-${highlightedIndex}`
                  : undefined
              }
            />
            {query.length > 0 && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={handleClear}
                aria-label="Clear search"
              >
                <LuX size={16} aria-hidden="true" />
              </button>
            )}
            <button
              type="submit"
              className="search-submit-btn"
              disabled={searchStatus === "loading"}
            >
              {searchStatus === "loading" ? "Searching..." : "Search"}
            </button>
          </form>

          {dropdownOpen && query.trim().length >= 2 && (
            <div className="search-dropdown">
              {searchStatus === "loading" && suggestions.length === 0 && (
                <div className="search-feedback">Searching matching cities...</div>
              )}

              {searchStatus === "error" && (
                <div className="search-feedback" role="alert">
                  {searchError}
                </div>
              )}

              {searchStatus === "no-results" && (
                <div className="search-feedback">
                  No cities found matching &ldquo;{query.trim()}&rdquo;.
                </div>
              )}

              {suggestions.length > 0 && (
                <ul
                  id="city-search-listbox"
                  role="listbox"
                  className="search-dropdown-list"
                >
                  {suggestions.map((item, index) => (
                    <li
                      key={`${item.key}-${index}`}
                      id={`city-option-${index}`}
                      role="option"
                      aria-selected={index === highlightedIndex}
                    >
                      <button
                        type="button"
                        className={`search-suggestion-btn ${
                          index === highlightedIndex ? "is-active" : ""
                        }`}
                        onClick={() => chooseLocation(item)}
                      >
                        <div>
                          <div className="suggestion-name">{item.name}</div>
                          <div className="suggestion-region">
                            {[item.region, item.country].filter(Boolean).join(", ")}
                          </div>
                        </div>
                        <span className="suggestion-coords tabular-nums">
                          {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        <div className="toolbar-utilities">
          <div className="unit-segmented" role="group" aria-label="Temperature unit">
            <button
              type="button"
              className={`unit-btn ${unit === "C" ? "is-active" : ""}`}
              onClick={() => onToggleUnit("C")}
              aria-pressed={unit === "C"}
            >
              °C
            </button>
            <button
              type="button"
              className={`unit-btn ${unit === "F" ? "is-active" : ""}`}
              onClick={() => onToggleUnit("F")}
              aria-pressed={unit === "F"}
            >
              °F
            </button>
          </div>

          <button
            type="button"
            className={`icon-utility-btn ${isRefreshing ? "is-spinning" : ""}`}
            onClick={onRefresh}
            disabled={isRefreshing}
            aria-label="Refresh weather data"
          >
            <LuRefreshCw size={15} aria-hidden="true" />
            <span>{isRefreshing ? "Updating" : "Refresh"}</span>
          </button>
        </div>
      </div>

      <FavoriteLocations
        favorites={favorites}
        recentSearches={recentSearches}
        activeLocation={activeLocation}
        onSelectLocation={onSelectLocation}
        onRemoveFavorite={onRemoveFavorite}
        onRemoveRecent={onRemoveRecent}
        onClearRecents={onClearRecents}
      />
    </section>
  );
}
