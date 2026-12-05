const WMO_MAP = {
  0: {
    label: "Clear Sky",
    description: "Clear atmospheric conditions with unobstructed sky",
    tooltip: "Minimal cloud cover and direct solar radiation during daytime.",
    iconType: "clear",
    dayTheme: "sunny",
    nightTheme: "night",
  },
  1: {
    label: "Mainly Clear",
    description: "Mostly clear sky with scattered light clouds",
    tooltip: "High visibility with only sparse high-altitude cloud cover.",
    iconType: "partly-cloudy",
    dayTheme: "sunny",
    nightTheme: "night",
  },
  2: {
    label: "Partly Cloudy",
    description: "Mixed sun and drifting cloud cover",
    tooltip: "Broken cloud layers alternating with clear intervals.",
    iconType: "partly-cloudy",
    dayTheme: "cloudy",
    nightTheme: "night",
  },
  3: {
    label: "Overcast",
    description: "Continuous cloud deck across the sky",
    tooltip: "Dense cloud cover reducing direct sunlight and diurnal swing.",
    iconType: "cloudy",
    dayTheme: "cloudy",
    nightTheme: "cloudy",
  },
  45: {
    label: "Fog",
    description: "Low-lying mist reducing surface visibility",
    tooltip: "Suspended water droplets near the surface limiting sightlines.",
    iconType: "fog",
    dayTheme: "cloudy",
    nightTheme: "cloudy",
  },
  48: {
    label: "Rime Fog",
    description: "Freezing fog depositing light frost",
    tooltip: "Supercooled fog droplets near or below freezing.",
    iconType: "fog",
    dayTheme: "cloudy",
    nightTheme: "cloudy",
  },
  51: {
    label: "Light Drizzle",
    description: "Gentle, fine mist-like precipitation",
    tooltip: "Very light rainfall from low stratus clouds.",
    iconType: "drizzle",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  53: {
    label: "Moderate Drizzle",
    description: "Steady fine rain across the area",
    tooltip: "Persistent light drizzle creating damp surface conditions.",
    iconType: "drizzle",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  55: {
    label: "Dense Drizzle",
    description: "Thick drizzle lowering visibility",
    tooltip: "Continuous fine precipitation with high surface humidity.",
    iconType: "rain",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  56: {
    label: "Freezing Drizzle",
    description: "Light drizzle freezing on contact",
    tooltip: "Sub-zero surface temperatures causing slick glaze ice.",
    iconType: "rain",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  57: {
    label: "Dense Freezing Drizzle",
    description: "Steady freezing drizzle creating icy surfaces",
    tooltip: "Accumulating glaze risk on exposed roads and walkways.",
    iconType: "rain",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  61: {
    label: "Light Rain",
    description: "Light passing rain showers",
    tooltip: "Low-intensity rainfall; an umbrella is helpful outdoors.",
    iconType: "rain",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  63: {
    label: "Moderate Rain",
    description: "Steady rainfall across the region",
    tooltip: "Consistent precipitation with wet roads and reduced visibility.",
    iconType: "rain",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  65: {
    label: "Heavy Rain",
    description: "Intense rainfall with pooling runoff",
    tooltip: "High precipitation rate reducing visibility significantly.",
    iconType: "heavy-rain",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  66: {
    label: "Freezing Rain",
    description: "Rain freezing onto cold surfaces",
    tooltip: "Liquid droplets freezing immediately upon ground impact.",
    iconType: "rain",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  67: {
    label: "Heavy Freezing Rain",
    description: "Strong freezing rain with rapid ice buildup",
    tooltip: "Hazardous ice accumulation potential.",
    iconType: "heavy-rain",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  71: {
    label: "Light Snow",
    description: "Soft, light snowfall",
    tooltip: "Light snow flurries with minimal initial accumulation.",
    iconType: "snow",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  73: {
    label: "Moderate Snow",
    description: "Steady snowfall accumulating steadily",
    tooltip: "Consistent snowflakes reducing visibility and cooling air.",
    iconType: "snow",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  75: {
    label: "Heavy Snow",
    description: "Dense snowfall with low visibility",
    tooltip: "Significant snow accumulation rate; travel caution advised.",
    iconType: "snow",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  77: {
    label: "Snow Grains",
    description: "Fine icy snow grains falling",
    tooltip: "Small frozen precipitation granules from stratus clouds.",
    iconType: "snow",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  80: {
    label: "Light Showers",
    description: "Brief scattered rain showers",
    tooltip: "Intermittent convective showers passing quickly.",
    iconType: "rain",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  81: {
    label: "Rain Showers",
    description: "Periodic moderate rain bursts",
    tooltip: "Passing shower bands with alternating dry breaks.",
    iconType: "rain",
    dayTheme: "rainy",
    nightTheme: "rainy",
  },
  82: {
    label: "Violent Showers",
    description: "Sudden heavy downpours",
    tooltip: "Intense localized rain showers with gusty outflow.",
    iconType: "heavy-rain",
    dayTheme: "stormy",
    nightTheme: "stormy",
  },
  85: {
    label: "Snow Showers",
    description: "Intermittent light snow bursts",
    tooltip: "Brief convective snow showers.",
    iconType: "snow",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  86: {
    label: "Heavy Snow Showers",
    description: "Strong passing snow squalls",
    tooltip: "Rapid visibility drops during passing snow bursts.",
    iconType: "snow",
    dayTheme: "snowy",
    nightTheme: "snowy",
  },
  95: {
    label: "Thunderstorm",
    description: "Active thunderstorm with lightning and gusts",
    tooltip: "Convective storm cells producing thunder, lightning, and rain.",
    iconType: "storm",
    dayTheme: "stormy",
    nightTheme: "stormy",
  },
  96: {
    label: "Storm with Hail",
    description: "Thunderstorm accompanied by light hail",
    tooltip: "Strong updrafts producing hailstones alongside lightning.",
    iconType: "storm",
    dayTheme: "stormy",
    nightTheme: "stormy",
  },
  99: {
    label: "Severe Thunderstorm",
    description: "Severe storm with heavy hail risk",
    tooltip: "Intense convective storm with damaging hail potential.",
    iconType: "storm",
    dayTheme: "stormy",
    nightTheme: "stormy",
  },
};

export function getWeatherInfo(code, isDay = true) {
  const entry = WMO_MAP[code] || {
    label: "Variable Conditions",
    description: "Current atmospheric observation",
    tooltip: "Live meteorological reading from Open-Meteo.",
    iconType: "partly-cloudy",
    dayTheme: "cloudy",
    nightTheme: "night",
  };

  return {
    ...entry,
    theme: isDay ? entry.dayTheme : entry.nightTheme,
  };
}

export function getLocationKey(loc) {
  if (!loc || typeof loc.latitude !== "number" || typeof loc.longitude !== "number") {
    return "";
  }
  return `${loc.latitude.toFixed(2)},${loc.longitude.toFixed(2)}`;
}

export function convertTemp(tempC, unit) {
  if (tempC === null || tempC === undefined || Number.isNaN(tempC)) return null;
  const val = unit === "F" ? (tempC * 9) / 5 + 32 : tempC;
  return Math.round(val);
}

export function formatTemp(tempC, unit, withUnit = false) {
  const converted = convertTemp(tempC, unit);
  if (converted === null) return "—";
  return withUnit ? `${converted}°${unit}` : `${converted}°`;
}

export function formatWindSpeed(kmh, unit) {
  if (kmh === null || kmh === undefined || Number.isNaN(kmh)) return null;
  if (unit === "F") {
    return `${Math.round(kmh * 0.621371)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function formatVisibility(meters, unit) {
  if (meters === null || meters === undefined || Number.isNaN(meters)) return null;
  if (unit === "F") {
    return `${(meters / 1609.34).toFixed(1)} mi`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}

export function formatPrecipitation(mm, unit) {
  if (mm === null || mm === undefined || Number.isNaN(mm)) return null;
  if (unit === "F") {
    return `${(mm / 25.4).toFixed(2)} in`;
  }
  return `${Number(mm).toFixed(1)} mm`;
}

export function getWindDirectionLabel(degrees) {
  if (degrees === null || degrees === undefined || Number.isNaN(degrees)) return null;
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const normalized = ((degrees % 360) + 360) % 360;
  return directions[Math.round(normalized / 45) % 8];
}

export function getUvSeverity(uv) {
  if (uv === null || uv === undefined || Number.isNaN(uv)) return null;
  if (uv < 3) return { label: "Low", advice: "Minimal sun protection needed" };
  if (uv < 6) return { label: "Moderate", advice: "Sunglasses and SPF recommended" };
  if (uv < 8) return { label: "High", advice: "Seek midday shade and wear SPF 30+" };
  if (uv < 11) return { label: "Very High", advice: "Limit direct midday sun exposure" };
  return { label: "Extreme", advice: "Avoid unprotected sun exposure" };
}

export function formatLocationClock(timezone, nowDate = new Date()) {
  try {
    const dateFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone || undefined,
      weekday: "short",
      month: "short",
      day: "numeric",
    });
    const timeFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone || undefined,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return {
      dateText: dateFormatter.format(nowDate),
      timeText: timeFormatter.format(nowDate),
    };
  } catch {
    return {
      dateText: nowDate.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      }),
      timeText: nowDate.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
    };
  }
}

export function formatHourLabel(isoString, isCurrent) {
  if (isCurrent) return "Now";
  if (!isoString || typeof isoString !== "string") return "";
  const timePart = isoString.split("T")[1] || "";
  const hourNum = Number(timePart.split(":")[0]);
  if (Number.isNaN(hourNum)) return isoString;
  const period = hourNum >= 12 ? "PM" : "AM";
  const displayHour = hourNum % 12 === 0 ? 12 : hourNum % 12;
  return `${displayHour} ${period}`;
}

export function formatSunTime(isoString) {
  if (!isoString || typeof isoString !== "string") return null;
  const timePart = isoString.split("T")[1];
  if (!timePart) return null;
  const [hStr, mStr] = timePart.split(":");
  const h = Number(hStr);
  if (Number.isNaN(h)) return null;
  const period = h >= 12 ? "PM" : "AM";
  const displayHour = h % 12 === 0 ? 12 : h % 12;
  return `${displayHour}:${mStr} ${period}`;
}

export function formatDayLabel(dateIso, index) {
  if (index === 0) return "Today";
  if (index === 1) return "Tomorrow";
  if (!dateIso) return "";
  const [year, month, day] = dateIso.split("-").map(Number);
  const utcDate = new Date(Date.UTC(year, month - 1, day));
  return utcDate.toLocaleDateString("en-US", {
    weekday: "short",
    timeZone: "UTC",
  });
}

export function formatUpdatedAgo(timestampMs) {
  if (!timestampMs) return "";
  const date = new Date(timestampMs);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}
