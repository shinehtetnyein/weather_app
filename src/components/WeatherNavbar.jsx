import React from "react";
import { LuMapPin, LuNavigation } from "react-icons/lu";

export default function WeatherNavbar({
  onOpenGeoPrompt,
  geoModalOpen,
  geoLoading,
  geoError,
  onConfirmGeo,
  onCloseGeoPrompt,
}) {
  return (
    <>
      <header className="top-nav-wrap">
        <div className="top-nav">
          <a href="#overview" className="brand-wordmark">
            SkyPulse
          </a>

          <nav className="nav-links" aria-label="Weather sections">
            <a href="#overview" className="nav-link-item">
              Overview
            </a>
            <a href="#hourly" className="nav-link-item">
              Hourly
            </a>
            <a href="#weekly" className="nav-link-item">
              7-Day
            </a>
            <a href="#details" className="nav-link-item">
              Details
            </a>
          </nav>

          <button
            type="button"
            className="primary-action-btn"
            onClick={onOpenGeoPrompt}
            aria-label="Use current device location"
          >
            <LuMapPin size={16} aria-hidden="true" />
            <span>Locate Me</span>
          </button>
        </div>
      </header>

      {geoModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="geo-modal-title"
        >
          <div className="modal-card">
            <h2 id="geo-modal-title" className="modal-title">
              Use your current location?
            </h2>
            <p className="modal-copy">
              SkyPulse requests your browser&apos;s approximate coordinates solely to
              fetch local forecasts and reverse-geocode your city name. Your
              location is never sent to or stored on an external account server.
            </p>
            {geoError && (
              <p className="modal-error-note" role="alert">
                {geoError}
              </p>
            )}
            <div className="modal-actions">
              <button
                type="button"
                className="icon-utility-btn"
                onClick={onCloseGeoPrompt}
                disabled={geoLoading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="primary-action-btn"
                onClick={onConfirmGeo}
                disabled={geoLoading}
              >
                <LuNavigation size={15} aria-hidden="true" />
                <span>{geoLoading ? "Locating..." : "Allow Location"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
