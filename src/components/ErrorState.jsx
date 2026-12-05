import React from "react";
import { LuRefreshCw, LuRotateCcw, LuTriangleAlert } from "react-icons/lu";

export default function ErrorState({ message, onRetry, onResetDefault }) {
  return (
    <section className="glass-panel error-panel" role="alert">
      <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#FCA5A5" }}>
        <LuTriangleAlert size={22} aria-hidden="true" />
        <h2 className="section-title">Unable to load weather forecast</h2>
      </div>
      <p style={{ margin: 0, color: "var(--text-secondary)", maxWidth: "60ch" }}>
        {message ||
          "We could not reach the weather service right now. Please check your connection and try again."}
      </p>
      <div className="error-actions">
        <button type="button" className="primary-action-btn" onClick={onRetry}>
          <LuRefreshCw size={16} aria-hidden="true" />
          <span>Try Again</span>
        </button>
        <button type="button" className="icon-utility-btn" onClick={onResetDefault}>
          <LuRotateCcw size={16} aria-hidden="true" />
          <span>Load Yangon</span>
        </button>
      </div>
    </section>
  );
}
