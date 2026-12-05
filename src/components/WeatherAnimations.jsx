import React, { useMemo } from "react";

const RAIN_DROPS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${((i * 19) % 96) + 2}%`,
  delay: `${((i * 0.37) % 2.1).toFixed(2)}s`,
  duration: `${(1.15 + (i % 5) * 0.18).toFixed(2)}s`,
  opacity: 0.3 + (i % 4) * 0.12,
}));

const SNOW_FLAKES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${((i * 23) % 95) + 2}%`,
  size: `${3 + (i % 4) * 1.5}px`,
  delay: `${((i * 0.65) % 5).toFixed(2)}s`,
  duration: `${(6.5 + (i % 5) * 1.3).toFixed(2)}s`,
}));

const NIGHT_STARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  top: `${((i * 17) % 58) + 4}%`,
  left: `${((i * 29) % 94) + 3}%`,
  size: `${1.5 + (i % 3) * 0.8}px`,
  delay: `${((i * 0.45) % 4).toFixed(2)}s`,
  duration: `${(2.8 + (i % 4) * 0.9).toFixed(2)}s`,
}));

export function WeatherAtmosphere({ theme = "night" }) {
  const safeTheme = useMemo(() => {
    const allowed = ["sunny", "cloudy", "rainy", "stormy", "snowy", "night"];
    return allowed.includes(theme) ? theme : "night";
  }, [theme]);

  return (
    <div
      className={`atmosphere-layer atmosphere-${safeTheme}`}
      aria-hidden="true"
    >
      <div className="atmosphere-gradient" />

      {safeTheme === "sunny" && (
        <>
          <div className="sun-glow" />
          <div className="sun-flare" />
        </>
      )}

      {(safeTheme === "cloudy" || safeTheme === "stormy") && (
        <>
          <div
            className={`cloud-band cloud-band--one ${
              safeTheme === "stormy" ? "cloud-band--storm" : ""
            }`}
          />
          <div
            className={`cloud-band cloud-band--two ${
              safeTheme === "stormy" ? "cloud-band--storm" : ""
            }`}
          />
        </>
      )}

      {(safeTheme === "rainy" || safeTheme === "stormy") && (
        <div className="rain-container">
          {RAIN_DROPS.map((drop) => (
            <span
              key={drop.id}
              className="rain-drop"
              style={{
                left: drop.left,
                animationDelay: drop.delay,
                animationDuration: drop.duration,
                opacity: drop.opacity,
              }}
            />
          ))}
        </div>
      )}

      {safeTheme === "stormy" && <div className="storm-flash" />}

      {safeTheme === "snowy" &&
        SNOW_FLAKES.map((flake) => (
          <span
            key={flake.id}
            className="snow-flake"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          />
        ))}

      {safeTheme === "night" && (
        <>
          <div className="night-moon" />
          {NIGHT_STARS.map((star) => (
            <span
              key={star.id}
              className="night-star"
              style={{
                top: star.top,
                left: star.left,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </>
      )}
    </div>
  );
}

export function WeatherIllustration({
  iconType = "partly-cloudy",
  isDay = true,
  size = 160,
  animated = true,
}) {
  const uid = useMemo(
    () => `wp-${iconType}-${isDay ? "d" : "n"}-${size}`,
    [iconType, isDay, size]
  );

  const renderSun = (cx = 32, cy = 32, r = 12) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${uid}-sun)`} />
      <g
        className={animated ? "svg-sun-rays" : ""}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <line x1={cx} y1={cy - r - 7} x2={cx} y2={cy - r - 3} />
        <line x1={cx} y1={cy + r + 3} x2={cx} y2={cy + r + 7} />
        <line x1={cx - r - 7} y1={cy} x2={cx - r - 3} y2={cy} />
        <line x1={cx + r + 3} y1={cy} x2={cx + r + 7} y2={cy} />
        <line x1={cx - r - 3} y1={cy - r - 3} x2={cx - r} y2={cy - r} />
        <line x1={cx + r} y1={cy + r} x2={cx + r + 3} y2={cy + r + 3} />
        <line x1={cx + r + 3} y1={cy - r - 3} x2={cx + r} y2={cy - r} />
        <line x1={cx - r} y1={cy + r} x2={cx - r - 3} y2={cy + r + 3} />
      </g>
    </g>
  );

  const renderMoon = (cx = 34, cy = 28) => (
    <path
      d={`M ${cx + 6} ${cy - 12} A 13 13 0 1 0 ${cx + 12} ${cy + 6} A 10 10 0 1 1 ${cx + 6} ${cy - 12} Z`}
      fill={`url(#${uid}-moon)`}
    />
  );

  const renderCloud = (dark = false, shiftY = 0) => (
    <path
      className={animated ? "svg-cloud-bob" : ""}
      d={`M 18 ${46 + shiftY} H 46 C 51.5 ${46 + shiftY} 56 ${41.5 + shiftY} 56 ${36 + shiftY} C 56 ${31 + shiftY} 52.3 ${26.9 + shiftY} 47.4 ${26.2 + shiftY} C 45.8 ${19.7 + shiftY} 39.9 ${15 + shiftY} 33 ${15 + shiftY} C 25.1 ${15 + shiftY} 18.6 ${21.1 + shiftY} 18.1 ${28.8 + shiftY} C 13.5 ${29.6 + shiftY} 10 ${33.6 + shiftY} 10 ${38.4 + shiftY} C 10 ${42.6 + shiftY} 13.6 ${46 + shiftY} 18 ${46 + shiftY} Z`}
      fill={dark ? `url(#${uid}-cloud-dark)` : `url(#${uid}-cloud)`}
    />
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-sun`} x1="16" y1="14" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-moon`} x1="20" y1="14" x2="46" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
        <linearGradient id={`${uid}-cloud`} x1="14" y1="16" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id={`${uid}-cloud-dark`} x1="14" y1="16" x2="50" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {iconType === "clear" && (isDay ? renderSun(32, 32, 13) : renderMoon(30, 32))}

      {iconType === "partly-cloudy" && (
        <>
          {isDay ? renderSun(41, 22, 9) : renderMoon(42, 20)}
          {renderCloud(false, 2)}
        </>
      )}

      {iconType === "cloudy" && renderCloud(false, -1)}

      {iconType === "fog" && (
        <>
          {renderCloud(false, -5)}
          <g stroke="#94A3B8" strokeWidth="2.6" strokeLinecap="round">
            <line x1="14" y1="47" x2="50" y2="47" />
            <line x1="19" y1="53" x2="45" y2="53" />
          </g>
        </>
      )}

      {(iconType === "drizzle" || iconType === "rain" || iconType === "heavy-rain") && (
        <>
          {renderCloud(iconType === "heavy-rain", -4)}
          <g stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round">
            <line
              className={animated ? "svg-rain-streak" : ""}
              x1="22"
              y1="47"
              x2="19"
              y2={iconType === "drizzle" ? "52" : "56"}
            />
            <line
              className={animated ? "svg-rain-streak svg-rain-streak--delay" : ""}
              x1="32"
              y1="47"
              x2="29"
              y2={iconType === "drizzle" ? "52" : "56"}
            />
            <line
              className={animated ? "svg-rain-streak" : ""}
              x1="42"
              y1="47"
              x2="39"
              y2={iconType === "drizzle" ? "52" : "56"}
            />
          </g>
        </>
      )}

      {iconType === "snow" && (
        <>
          {renderCloud(false, -4)}
          <g fill="#DCE7F5">
            <circle className={animated ? "svg-rain-streak" : ""} cx="22" cy="51" r="2.3" />
            <circle className={animated ? "svg-rain-streak svg-rain-streak--delay" : ""} cx="32" cy="54" r="2.3" />
            <circle className={animated ? "svg-rain-streak" : ""} cx="42" cy="51" r="2.3" />
          </g>
        </>
      )}

      {iconType === "storm" && (
        <>
          {renderCloud(true, -5)}
          <polygon
            points="34,42 26,52 32,52 29,60 40,49 34,49"
            fill="#FACC15"
          />
        </>
      )}
    </svg>
  );
}
