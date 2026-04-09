import { useState } from "react";
import { MONTHS } from "../constants/themes";
import { formatDateKey, daysBetween } from "../utils/dateUtils";

/**
 * Header — left panel of the wall calendar.
 * Features a real hero photo at the top that matches the current month's
 * season/mood, followed by month identity and navigation controls.
 */
export default function Header({
  month,
  year,
  theme,
  startDate,
  endDate,
  awaitingEnd,
  onPrev,
  onNext,
  onToday,
  onClearSelection,
  mode,
  toggleMode
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const hasRange = startDate && endDate;
  const duration = hasRange ? daysBetween(startDate, endDate) : 0;

  return (
    <div className="hero-panel">
      {/* ── Hero Image ─────────────────────────────────────── */}
      <div className="hero-image-wrap">
        {/* Skeleton shown until image loads */}
        {!imgLoaded && <div className="hero-image-skeleton" aria-hidden="true" />}

        <img
          key={theme.heroImage}
          src={theme.heroImage}
          alt={`${MONTHS[month]} — ${theme.title}`}
          className={`hero-image ${imgLoaded ? "hero-image--loaded" : ""}`}
          onLoad={() => setImgLoaded(true)}
        />

        {/* Gradient overlay so text below reads cleanly */}
        <div className="hero-image-overlay" aria-hidden="true" />

        {/* Month title overlaid on image bottom */}
        <div className="hero-image-caption">
          <span className="hero-image-caption__icon" aria-hidden="true">
            {theme.icon}
          </span>
          <span className="hero-image-caption__name">{MONTHS[month]}</span>
          <span className="hero-image-caption__year">{year}</span>
        </div>
      </div>

      {/* ── Theme Identity ─────────────────────────────────── */}
      <div className="hero-identity">
        <div className="hero-identity__theme">{theme.title}</div>
        <div className="hero-identity__tagline">{theme.tagline}</div>
      </div>

      {/* ── Range Badge ────────────────────────────────────── */}
      {(startDate || awaitingEnd) && (
        <div className="range-badge">
          <div className="range-badge__label">Selected Range</div>
          <div className="range-badge__date">
            {startDate && <div>From: {formatDateKey(startDate)}</div>}
            {endDate
              ? <div>To: {formatDateKey(endDate)}</div>
              : <div className="range-badge__pending">Pick end date…</div>
            }
          </div>
          {hasRange && duration > 1 && (
            <div className="range-badge__duration">
              {duration} day{duration !== 1 ? "s" : ""}
            </div>
          )}
          <button
            className="range-badge__clear"
            onClick={onClearSelection}
            aria-label="Clear selection"
          >
            ✕
          </button>
        </div>
      )}

      {/* ── Navigation ─────────────────────────────────────── */}
      <div className="nav-controls">
        <button className="nav-btn" onClick={onPrev} aria-label="Previous month">‹</button>
        <button className="nav-btn nav-btn--today" onClick={onToday} aria-label="Go to today">Today</button>
        <button className="nav-btn" onClick={onNext} aria-label="Next month">›</button>
        <button className="nav-btn" onClick={toggleMode} aria-label="Toggle theme">
    {mode === "dark" ? "☀️" : "🌙"}
  </button>
      </div>
    </div>
  );
}
