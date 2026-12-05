import React, { useState } from "react";
import {
  LuCloud,
  LuCloudRain,
  LuCompass,
  LuDroplets,
  LuEye,
  LuGauge,
  LuInfo,
  LuNavigation2,
  LuSun,
  LuSunrise,
  LuSunset,
  LuThermometer,
  LuWind,
} from "react-icons/lu";
import {
  formatPrecipitation,
  formatSunTime,
  formatTemp,
  formatVisibility,
  formatWindSpeed,
  getUvSeverity,
  getWindDirectionLabel,
} from "../utils/weatherUtils";

export default function WeatherDetails({ current, unit }) {
  const [openTooltipId, setOpenTooltipId] = useState(null);

  if (!current) return null;

  const uvInfo = getUvSeverity(current.uvIndex);
  const windDirLabel = getWindDirectionLabel(current.windDirectionDeg);
  const sunriseText = formatSunTime(current.sunriseIso);
  const sunsetText = formatSunTime(current.sunsetIso);
  const visibilityText = formatVisibility(current.visibilityMeters, unit);
  const windSpeedText = formatWindSpeed(current.windSpeedKmh, unit);
  const precipText = formatPrecipitation(current.precipitationMm, unit);

  const cards = [
    {
      id: "feels-like",
      label: "Feels Like",
      icon: LuThermometer,
      value:
        current.apparentTemperatureC !== null &&
        current.apparentTemperatureC !== undefined
          ? formatTemp(current.apparentTemperatureC, unit, true)
          : null,
      note:
        current.apparentTemperatureC !== null && current.temperatureC !== null
          ? Math.abs(current.apparentTemperatureC - current.temperatureC) < 1.5
            ? "Similar to actual temperature"
            : current.apparentTemperatureC > current.temperatureC
            ? "Warmer due to humidity"
            : "Cooler due to wind chill"
          : null,
      tooltip: "Apparent temperature accounting for wind speed and humidity.",
    },
    {
      id: "humidity",
      label: "Humidity",
      icon: LuDroplets,
      value:
        current.humidity !== null && current.humidity !== undefined
          ? `${Math.round(current.humidity)}%`
          : null,
      note:
        current.humidity !== null
          ? current.humidity >= 75
            ? "Humid air"
            : current.humidity <= 35
            ? "Dry air"
            : "Comfortable range"
          : null,
      tooltip: "Relative moisture content in the air compared to saturation.",
    },
    {
      id: "wind-speed",
      label: "Wind Speed",
      icon: LuWind,
      value: windSpeedText,
      note:
        current.windSpeedKmh !== null
          ? current.windSpeedKmh >= 35
            ? "Breezy to strong gusts"
            : current.windSpeedKmh >= 15
            ? "Moderate breeze"
            : "Light air movement"
          : null,
      tooltip: "Sustained wind velocity measured 10 meters above ground.",
    },
    {
      id: "wind-direction",
      label: "Wind Direction",
      icon: LuCompass,
      value:
        windDirLabel !== null
          ? `${windDirLabel} (${Math.round(current.windDirectionDeg)}°)`
          : null,
      note: "Origin bearing",
      customVisual:
        current.windDirectionDeg !== null &&
        current.windDirectionDeg !== undefined ? (
          <span
            className="wind-compass-arrow"
            style={{ transform: `rotate(${current.windDirectionDeg}deg)` }}
            aria-hidden="true"
          >
            <LuNavigation2 size={18} />
          </span>
        ) : null,
      tooltip: "Compass direction from which the wind is blowing.",
    },
    {
      id: "visibility",
      label: "Visibility",
      icon: LuEye,
      value: visibilityText,
      note:
        current.visibilityMeters !== null
          ? current.visibilityMeters >= 10000
            ? "Clear sightlines"
            : "Reduced atmospheric range"
          : null,
      tooltip: "Maximum horizontal distance at which objects remain clearly visible.",
    },
    {
      id: "uv-index",
      label: "UV Index",
      icon: LuSun,
      value:
        current.uvIndex !== null && current.uvIndex !== undefined
          ? Number(current.uvIndex).toFixed(1)
          : null,
      note: uvInfo ? `${uvInfo.label} · ${uvInfo.advice}` : null,
      tooltip: "Ultraviolet radiation intensity scale at the current hour.",
    },
    {
      id: "pressure",
      label: "Pressure",
      icon: LuGauge,
      value:
        current.pressureHpa !== null && current.pressureHpa !== undefined
          ? `${Math.round(current.pressureHpa)} hPa`
          : null,
      note:
        current.pressureHpa !== null
          ? current.pressureHpa >= 1018
            ? "High pressure system"
            : current.pressureHpa <= 1005
            ? "Low pressure trough"
            : "Steady surface pressure"
          : null,
      tooltip: "Atmospheric surface pressure in hectopascals.",
    },
    {
      id: "sunrise",
      label: "Sunrise",
      icon: LuSunrise,
      value: sunriseText,
      note: "Local morning horizon",
      tooltip: "Local time when the upper edge of the sun appears.",
    },
    {
      id: "sunset",
      label: "Sunset",
      icon: LuSunset,
      value: sunsetText,
      note: "Local evening horizon",
      tooltip: "Local time when the sun dips below the western horizon.",
    },
    {
      id: "cloud-cover",
      label: "Cloud Cover",
      icon: LuCloud,
      value:
        current.cloudCoverPct !== null && current.cloudCoverPct !== undefined
          ? `${Math.round(current.cloudCoverPct)}%`
          : null,
      note:
        current.cloudCoverPct !== null
          ? current.cloudCoverPct >= 75
            ? "Mostly overcast"
            : current.cloudCoverPct <= 20
            ? "Mostly clear sky"
            : "Scattered clouds"
          : null,
      tooltip: "Fraction of the sky dome obscured by clouds.",
    },
    {
      id: "precipitation",
      label: "Precipitation",
      icon: LuCloudRain,
      value: precipText,
      note:
        current.precipitationMm !== null
          ? current.precipitationMm > 0
            ? "Active rainfall measured"
            : "Dry surface conditions"
          : null,
      tooltip: "Total liquid-equivalent precipitation in the current interval.",
    },
  ].filter((item) => item.value !== null && item.value !== undefined);

  return (
    <section
      id="details"
      className="glass-panel"
      aria-label="Atmospheric weather details"
    >
      <div className="section-header-row">
        <div>
          <h2 className="section-title">Weather Details</h2>
          <span className="section-subtitle">
            Live atmospheric readings from Open-Meteo
          </span>
        </div>
      </div>

      <div className="details-grid">
        {cards.map((card) => {
          const IconComponent = card.icon;
          const isOpen = openTooltipId === card.id;
          return (
            <article key={card.id} className="detail-card">
              <div className="detail-card-top">
                <span className="detail-label-wrap">
                  <IconComponent size={16} aria-hidden="true" />
                  <span>{card.label}</span>
                </span>

                <span
                  className="tooltip-anchor"
                  onMouseEnter={() => setOpenTooltipId(card.id)}
                  onMouseLeave={() => setOpenTooltipId(null)}
                >
                  <button
                    type="button"
                    className="tooltip-trigger"
                    onClick={() =>
                      setOpenTooltipId(isOpen ? null : card.id)
                    }
                    onFocus={() => setOpenTooltipId(card.id)}
                    onBlur={() => setOpenTooltipId(null)}
                    aria-label={`${card.label} details`}
                    aria-expanded={isOpen}
                  >
                    <LuInfo size={12} aria-hidden="true" />
                  </button>
                  {isOpen && (
                    <span className="tooltip-bubble" role="tooltip">
                      {card.tooltip}
                    </span>
                  )}
                </span>
              </div>

              <div>
                <div className="detail-value-row">
                  <span className="detail-value tabular-nums">{card.value}</span>
                  {card.customVisual}
                </div>
                {card.note && <div className="detail-note">{card.note}</div>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
