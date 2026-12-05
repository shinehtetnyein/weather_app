import { getLocationKey } from "./weatherUtils";

const STORAGE_KEYS = {
  UNIT: "skypulse_unit_v1",
  FAVORITES: "skypulse_favorites_v1",
  RECENTS: "skypulse_recents_v1",
  LAST_LOCATION: "skypulse_last_location_v1",
};

export const DEFAULT_LOCATION = {
  key: "16.87,96.20",
  name: "Yangon",
  region: "Yangon",
  country: "Myanmar",
  latitude: 16.8661,
  longitude: 96.1951,
  timezone: "Asia/Yangon",
};

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getSavedUnit() {
  const unit = safeRead(STORAGE_KEYS.UNIT, "C");
  return unit === "F" ? "F" : "C";
}

export function saveUnit(unit) {
  safeWrite(STORAGE_KEYS.UNIT, unit === "F" ? "F" : "C");
}

export function getFavorites() {
  const list = safeRead(STORAGE_KEYS.FAVORITES, []);
  return Array.isArray(list) ? list : [];
}

export function isFavoriteLocation(favorites, location) {
  const key = getLocationKey(location);
  return Boolean(key && favorites.some((item) => getLocationKey(item) === key));
}

export function toggleFavoriteLocation(location) {
  const favorites = getFavorites();
  const key = getLocationKey(location);
  if (!key) return favorites;

  const exists = favorites.some((item) => getLocationKey(item) === key);
  const next = exists
    ? favorites.filter((item) => getLocationKey(item) !== key)
    : [{ ...location, key }, ...favorites].slice(0, 8);

  safeWrite(STORAGE_KEYS.FAVORITES, next);
  return next;
}

export function removeFavoriteLocation(locationKey) {
  const next = getFavorites().filter((item) => getLocationKey(item) !== locationKey);
  safeWrite(STORAGE_KEYS.FAVORITES, next);
  return next;
}

export function getRecentSearches() {
  const list = safeRead(STORAGE_KEYS.RECENTS, []);
  return Array.isArray(list) ? list : [];
}

export function addRecentSearch(location) {
  const key = getLocationKey(location);
  if (!key) return getRecentSearches();

  const filtered = getRecentSearches().filter((item) => getLocationKey(item) !== key);
  const next = [{ ...location, key }, ...filtered].slice(0, 6);
  safeWrite(STORAGE_KEYS.RECENTS, next);
  return next;
}

export function removeRecentSearch(locationKey) {
  const next = getRecentSearches().filter((item) => getLocationKey(item) !== locationKey);
  safeWrite(STORAGE_KEYS.RECENTS, next);
  return next;
}

export function clearRecentSearches() {
  safeWrite(STORAGE_KEYS.RECENTS, []);
  return [];
}

export function getLastLocation() {
  const saved = safeRead(STORAGE_KEYS.LAST_LOCATION, null);
  if (
    saved &&
    typeof saved.latitude === "number" &&
    typeof saved.longitude === "number" &&
    saved.name
  ) {
    return saved;
  }
  return DEFAULT_LOCATION;
}

export function saveLastLocation(location) {
  if (!location || typeof location.latitude !== "number") return;
  safeWrite(STORAGE_KEYS.LAST_LOCATION, {
    ...location,
    key: getLocationKey(location),
  });
}
