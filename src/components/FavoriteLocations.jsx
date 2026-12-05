import React from "react";
import { LuClock, LuStar, LuX } from "react-icons/lu";
import { getLocationKey } from "../utils/weatherUtils";

export default function FavoriteLocations({
  favorites,
  recentSearches,
  activeLocation,
  onSelectLocation,
  onRemoveFavorite,
  onRemoveRecent,
  onClearRecents,
}) {
  const activeKey = getLocationKey(activeLocation);
  const hasFavorites = favorites.length > 0;
  const hasRecents = recentSearches.length > 0;

  if (!hasFavorites && !hasRecents) {
    return null;
  }

  return (
    <div className="saved-strip" aria-label="Saved and recent locations">
      {hasFavorites && (
        <div className="saved-group">
          <span className="saved-label">Favorites</span>
          {favorites.map((loc) => {
            const key = getLocationKey(loc);
            const isCurrent = key === activeKey;
            return (
              <span key={key} className="saved-item-wrap">
                <button
                  type="button"
                  className={`saved-city-btn ${isCurrent ? "is-current" : ""}`}
                  onClick={() => onSelectLocation(loc)}
                  aria-current={isCurrent ? "location" : undefined}
                >
                  <LuStar size={13} aria-hidden="true" />
                  <span>{loc.name}</span>
                </button>
                <button
                  type="button"
                  className="saved-remove-btn"
                  onClick={() => onRemoveFavorite(key)}
                  aria-label={`Remove ${loc.name} from favorites`}
                >
                  <LuX size={13} aria-hidden="true" />
                </button>
              </span>
            );
          })}
        </div>
      )}

      {hasRecents && (
        <div className="saved-group">
          <span className="saved-label">Recent</span>
          {recentSearches.map((loc) => {
            const key = getLocationKey(loc);
            const isCurrent = key === activeKey;
            return (
              <span key={key} className="saved-item-wrap">
                <button
                  type="button"
                  className={`saved-city-btn ${isCurrent ? "is-current" : ""}`}
                  onClick={() => onSelectLocation(loc)}
                >
                  <LuClock size={13} aria-hidden="true" />
                  <span>{loc.name}</span>
                </button>
                <button
                  type="button"
                  className="saved-remove-btn"
                  onClick={() => onRemoveRecent(key)}
                  aria-label={`Remove ${loc.name} from recent searches`}
                >
                  <LuX size={13} aria-hidden="true" />
                </button>
              </span>
            );
          })}
          <button
            type="button"
            className="saved-remove-btn"
            style={{ width: "auto", padding: "0 8px", fontSize: "0.78rem" }}
            onClick={onClearRecents}
            aria-label="Clear recent searches"
          >
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
