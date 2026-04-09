import { useState } from "react";
import { getHoliday } from "../utils/dateUtils";
import { HOLIDAYS } from "../constants/themes";

/**
 * Day — a single cell in the calendar grid.
 *
 * Props:
 *  day          – number | null
 *  state        – "normal" | "today" | "start" | "end" | "between" |
 *                 "between-start" | "between-end" | "preview" | "empty"
 *  month        – 0-indexed month (for holiday lookup)
 *  hasNote      – boolean, show note indicator dot
 *  onMouseEnter – () => void
 *  onMouseLeave – () => void
 *  onClick      – () => void
 */
export default function Day({
  day,
  state,
  month,
  hasNote,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) {
  const [showTooltip, setShowTooltip] = useState(false);

  if (!day) {
    return <div className="day-wrapper day-cell day-cell--empty" aria-hidden="true" />;
  }

  const holiday = getHoliday(month, day, HOLIDAYS);

  const isBetweenVariant =
    state === "between" ||
    state === "between-start" ||
    state === "between-end" ||
    state === "preview";

  const wrapperClass = [
    "day-wrapper",
    isBetweenVariant ? `day-wrapper--${state}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const cellClass = [
    "day-cell",
    `day-cell--${state}`,
  ]
    .filter(Boolean)
    .join(" ");

  const handleMouseEnter = () => {
    onMouseEnter?.();
    if (holiday) setShowTooltip(true);
  };

  const handleMouseLeave = () => {
    onMouseLeave?.();
    setShowTooltip(false);
  };

  return (
    <div className={wrapperClass}>
      <div
        className={cellClass}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        role="button"
        tabIndex={0}
        aria-label={`Day ${day}${holiday ? `, ${holiday}` : ""}`}
        onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      >
        {day}

        {/* Holiday indicator */}
        {holiday && <div className="day-cell__holiday-dot" />}

        {/* Note indicator */}
        {hasNote && !holiday && <div className="day-cell__note-dot" />}

        {/* Holiday tooltip */}
        {showTooltip && holiday && (
          <div className="holiday-tooltip" role="tooltip">
            {holiday}
          </div>
        )}
      </div>
    </div>
  );
}
