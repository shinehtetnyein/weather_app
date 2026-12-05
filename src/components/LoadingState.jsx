import React from "react";

export default function LoadingState() {
  return (
    <div className="dashboard-stack" aria-busy="true" aria-label="Loading weather forecast">
      <section className="glass-panel hero-panel">
        <div className="hero-grid">
          <div>
            <div className="skeleton-block" style={{ width: "220px", height: "36px" }} />
            <div
              className="skeleton-block"
              style={{ width: "280px", height: "18px", marginTop: "12px" }}
            />
            <div className="hero-temp-band" style={{ marginTop: "28px" }}>
              <div className="skeleton-block" style={{ width: "160px", height: "86px" }} />
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div className="skeleton-block" style={{ width: "140px", height: "24px" }} />
                <div className="skeleton-block" style={{ width: "210px", height: "16px" }} />
              </div>
            </div>
            <div
              className="skeleton-block"
              style={{ width: "100%", height: "20px", marginTop: "28px" }}
            />
          </div>
          <div className="hero-visual-side">
            <div
              className="skeleton-block"
              style={{ width: "156px", height: "156px", borderRadius: "50%" }}
            />
          </div>
        </div>
      </section>

      <section className="glass-panel">
        <div className="skeleton-block" style={{ width: "180px", height: "22px", marginBottom: "18px" }} />
        <div style={{ display: "flex", gap: "12px", overflow: "hidden" }}>
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="skeleton-block"
              style={{ flex: "0 0 112px", height: "136px" }}
            />
          ))}
        </div>
      </section>

      <section className="glass-panel">
        <div className="skeleton-block" style={{ width: "180px", height: "22px", marginBottom: "18px" }} />
        <div className="details-grid">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="skeleton-block" style={{ height: "96px" }} />
          ))}
        </div>
      </section>
    </div>
  );
}
