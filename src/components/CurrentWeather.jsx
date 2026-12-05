import React, { useEffect, useRef, useState } from "react";
import { LuInfo, LuStar } from "react-icons/lu";
import {
  convertTemp,
  formatLocationClock,
  formatTemp,
  formatUpdatedAgo,
  getWeatherInfo,
} from "../utils/weatherUtils";
import { WeatherIllustration } from "./WeatherAnimations";

export default function CurrentWeather({
  weather,
  unit,
  isFavorite,
  onToggleFavorite,
}) {
  const { location, current } = weather;
  const info = getWeatherInfo(current.weatherCode, current.isDay);

  const [now, setNow] = useState(() => new Date());
  const [tooltipOpen, setTooltipOpen] = useState(false);

  const targetTemp = convertTemp(current.temperatureC, unit);
  const [displayedTemp, setDisplayedTemp] = useState(targetTemp);
  const prevTempRef = useRef(targetTemp);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const startTemp = prevTempRef.current;
    if (
      targetTemp === null ||
      startTemp === null ||
      startTemp === targetTemp ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplayedTemp(targetTemp);
      prevTempRef.current = targetTemp;
      return undefined;
    }

    let rafId = 0;
    const duration = 260;
    const startTime = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const interpolated = Math.round(
        startTemp + (targetTemp - startTemp) * eased
      );
      setDisplayedTemp(interpolated);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        prevTempRef.current = targetTemp;
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [targetTemp]);

  const { dateText, timeText } = formatLocationClock(location.timezone, now);
  const regionParts = [location.region, location.country]
    .filter(Boolean)
    .filter((item, idx, arr) => item !== location.name && arr.indexOf(item) === idx);

  return (
    <section
      id="overview"
      className="glass-panel hero-panel"
      aria-label="Current weather overview"
    >
      <div className="hero-grid">
        <div>
          <div className="hero-location-row">
            <div>
              <h1 className="hero-location-title">{location.name}</h1>
              <div className="hero-meta-line">
                {regionParts.length > 0 && (
                  <>
                    <span>{regionParts.join(", ")}</span>
                    <span className="meta-sep" aria-hidden="true">
                      ·
                    </span>
                  </>
                )}
                <span className="tabular-nums">{dateText}</span>
                <span className="meta-sep" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums">{timeText}</span>
              </div>
            </div>

            <button
              type="button"
              className={`favorite-toggle-btn ${isFavorite ? "is-saved" : ""}`}
              onClick={() => onToggleFavorite(location)}
              aria-pressed={isFavorite}
            >
              <LuStar
                size={15}
                fill={isFavorite ? "currentColor" : "none"}
                aria-hidden="true"
              />
              <span>{isFavorite ? "Saved" : "Save"}</span>
            </button>
          </div>

          <div className="hero-temp-band">
            <div className="hero-temp-value" aria-live="polite">
              {displayedTemp !== null ? `${displayedTemp}°` : "—"}
            </div>

            <div className="hero-condition-col">
              <div className="hero-condition-row">
                <span className="hero-condition-name">{info.label}</span>
                <span
                  className="tooltip-anchor"
                  onMouseEnter={() => setTooltipOpen(true)}
                  onMouseLeave={() => setTooltipOpen(false)}
                >
                  <button
                    type="button"
                    className="tooltip-trigger"
                    onClick={() => setTooltipOpen((prev) => !prev)}
                    onFocus={() => setTooltipOpen(true)}
                    onBlur={() => setTooltipOpen(false)}
                    aria-label="Condition explanation"
                    aria-expanded={tooltipOpen}
                  >
                    <LuInfo size={13} aria-hidden="true" />
                  </button>
                  {tooltipOpen && (
                    <span className="tooltip-bubble" role="tooltip">
                      {info.tooltip}
                    </span>
                  )}
                </span>
              </div>
              <p className="hero-condition-desc">{info.description}</p>
            </div>
          </div>

          <div className="hero-summary-line">
            <span>
              Feels like{" "}
              <strong className="tabular-nums">
                {formatTemp(current.apparentTemperatureC, unit, true)}
              </strong>
            </span>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <span>
              High{" "}
              <strong className="tabular-nums">
                {formatTemp(current.tempMaxC, unit)}
              </strong>
            </span>
            <span className="meta-sep" aria-hidden="true">
              ·
            </span>
            <span>
              Low{" "}
              <strong className="tabular-nums">
                {formatTemp(current.tempMinC, unit)}
              </strong>
            </span>
          </div>
        </div>

        <div className="hero-visual-side">
          <div className="hero-illustration-wrap">
            <WeatherIllustration
              iconType={info.iconType}
              isDay={current.isDay}
              size={184}
              animated
            />
          </div>
          <div className="hero-updated-text tabular-nums">
            Last updated at {formatUpdatedAgo(current.fetchedAt)}
          </div>
        </div>
      </div>
    </section>
  );
}
