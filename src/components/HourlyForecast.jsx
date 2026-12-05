import React, { useRef } from "react";
import { LuChevronLeft, LuChevronRight, LuDroplets } from "react-icons/lu";
import {
  formatHourLabel,
  formatTemp,
  formatWindSpeed,
  getWeatherInfo,
} from "../utils/weatherUtils";
import { WeatherIllustration } from "./WeatherAnimations";

export default function HourlyForecast({ hourly, unit }) {
  const trackRef = useRef(null);

  if (!Array.isArray(hourly) || hourly.length === 0) {
    return null;
  }

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 340,
      behavior: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <section
      id="hourly"
      className="glass-panel"
      aria-label="Hourly weather forecast"
    >
      <div className="section-header-row">
        <div>
          <h2 className="section-title">Hourly Forecast</h2>
          <span className="section-subtitle">Next 24 hours in local time</span>
        </div>

        <div className="hourly-controls">
          <button
            type="button"
            className="scroll-step-btn"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll hourly forecast left"
          >
            <LuChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="scroll-step-btn"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll hourly forecast right"
          >
            <LuChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={trackRef} className="hourly-track" tabIndex={0}>
        {hourly.map((item) => {
          const info = getWeatherInfo(item.weatherCode, item.isDay);
          const windText = formatWindSpeed(item.windSpeedKmh, unit);
          const showPrecip =
            item.precipProbabilityPct !== null &&
            item.precipProbabilityPct !== undefined;

          return (
            <article
              key={item.timeIso}
              className={`hourly-card ${item.isCurrentHour ? "is-now" : ""}`}
              title={`${info.label}${windText ? ` · Wind ${windText}` : ""}`}
            >
              <span className="hourly-time tabular-nums">
                {formatHourLabel(item.timeIso, item.isCurrentHour)}
              </span>

              <WeatherIllustration
                iconType={info.iconType}
                isDay={item.isDay}
                size={36}
                animated={false}
              />

              <span className="hourly-temp tabular-nums">
                {formatTemp(item.temperatureC, unit)}
              </span>

              <div className="hourly-sub tabular-nums">
                {showPrecip && (
                  <span className="hourly-precip">
                    <LuDroplets
                      size={11}
                      style={{ marginRight: "3px", verticalAlign: "-1px" }}
                      aria-hidden="true"
                    />
                    {item.precipProbabilityPct}%
                  </span>
                )}
                {windText && <span>{windText}</span>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
