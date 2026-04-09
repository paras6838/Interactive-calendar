import { toDateKey } from "../utils/dateUtils";
import { WEEK_DAYS } from "../constants/themes";
import Day from "./Day";
import Notes from "./Notes";

// Calendar — the right panel: week-day headers, day grid, and notes.
 
export default function Calendar({
  year,
  month,
  cells,
  getDayState,
  onDayClick,
  onDayHover,
  onDayLeave,
  isFlipping,
  flipDirection,
  currentRangeKey,
  noteText,
  onNoteChange,
  onSave,
  onDelete,
  allNotes,
  awaitingEnd,
}) {
  //flip animation
  const flipClass = isFlipping
    ? `flipping-${flipDirection}`
    : "";

  // Build a set of date-keys that have notes (for dot indicators)
  const noteKeys = new Set(Object.keys(allNotes).flatMap((k) => k.split("_")));

  return (
    <div className="calendar-right">
      {}
      <div className="weekday-row" role="row">
        {WEEK_DAYS.map((d) => (
          <div key={d} className="weekday-label" role="columnheader" aria-label={d}>
            {d}
          </div>
        ))}
      </div>

      {/* Day grid with flip animation wrapper */}
      <div className="calendar-grid-wrapper">
        <div
          className={`calendar-grid-inner ${flipClass}`}
          role="grid"
          aria-label={`Calendar grid`}
        >
          <div className="calendar-grid">
            {cells.map((day, i) => {
              const state = getDayState(day, i, cells);
              const dayKey = day ? toDateKey(year, month, day) : null;
              const hasNote = dayKey ? noteKeys.has(dayKey) : false;

              return (
                <Day
                  key={i}
                  day={day}
                  state={state}
                  month={month}
                  hasNote={hasNote}
                  onClick={() => onDayClick(day)}
                  onMouseEnter={() => onDayHover(day)}
                  onMouseLeave={onDayLeave}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Notes */}
      <Notes
        currentRangeKey={currentRangeKey}
        noteText={noteText}
        onNoteChange={onNoteChange}
        onSave={onSave}
        onDelete={onDelete}
        allNotes={allNotes}
        awaitingEnd={awaitingEnd}
      />
    </div>
  );
}
