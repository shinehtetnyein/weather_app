import React, { useEffect, useRef, useState } from "react";
import { LuDroplets } from "react-icons/lu";
import {
  convertTemp,
  formatDayLabel,
  formatTemp,
  getWeatherInfo,
} from "../utils/weatherUtils";
import { WeatherIllustration } from "./WeatherAnimations";

export default function WeeklyForecast({ daily, unit }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!Array.isArray(daily) || daily.length === 0) {
    return null;
  }

  const validMins = daily
    .map((d) => convertTemp(d.tempMinC, unit))
    .filter((v) => v !== null);
  const validMaxs = daily
    .map((d) => convertTemp(d.tempMaxC, unit))
    .filter((v) => v !== null);

  const globalMin = validMins.length ? Math.min(...validMins) : 0;
  const globalMax = validMaxs.length ? Math.max(...validMaxs) : 30;
  const span = Math.max(globalMax - globalMin, 1);

  return (
    <section
      id="weekly"
      ref={sectionRef}
      className={`glass-panel reveal-section ${visible ? "is-visible" : ""}`}
      aria-label="7-day weather forecast"
    >
      <div className="section-header-row">
        <div>
          <h2 className="section-title">7-Day Forecast</h2>
          <span className="section-subtitle">
            Daily temperature range and precipitation outlook
          </span>
        </div>
      </div>

      <div className="weekly-list">
        {daily.map((day, idx) => {
          const info = getWeatherInfo(day.weatherCode, true);
          const minVal = convertTemp(day.tempMinC, unit);
          const maxVal = convertTemp(day.tempMaxC, unit);

          const leftPct =
            minVal !== null ? ((minVal - globalMin) / span) * 100 : 0;
          const widthPct =
            minVal !== null && maxVal !== null
              ? Math.max(((maxVal - minVal) / span) * 100, 8)
              : 20;

          return (
            <div
              key={day.dateIso}
              className="weekly-row"
              style={{
                transitionDelay: visible ? `${idx * 40}ms` : "0ms",
              }}
            >
              <span className="weekly-day">{formatDayLabel(day.dateIso, idx)}</span>

              <WeatherIllustration
                iconType={info.iconType}
                isDay
                size={30}
                animated={false}
              />

              <span className="weekly-condition">{info.label}</span>

              <span className="weekly-precip tabular-nums">
                {day.precipProbabilityMaxPct !== null &&
                day.precipProbabilityMaxPct > 0 ? (
                  <>
                    <LuDroplets
                      size={12}
                      style={{ marginRight: "4px", verticalAlign: "-1px" }}
                      aria-hidden="true"
                    />
                    {day.precipProbabilityMaxPct}%
                  </>
                ) : (
                  ""
                )}
              </span>

              <div className="weekly-range-wrap">
                <span className="weekly-min tabular-nums">
                  {formatTemp(day.tempMinC, unit)}
                </span>
                <div className="range-bar-track" aria-hidden="true">
                  <div
                    className="range-bar-fill"
                    style={{
                      left: `${leftPct}%`,
                      width: `${Math.min(widthPct, 100 - leftPct)}%`,
                    }}
                  />
                </div>
                <span className="weekly-max tabular-nums">
                  {formatTemp(day.tempMaxC, unit)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
