import { useRef } from "react";
import { formatDateKey } from "../utils/dateUtils";

/**
 * Notes — integrated notes section for the calendar.
 *
 * Supports notes attached to a selected date range, displayed
 * as a list of saved entries below the textarea.
 */
export default function Notes({
  currentRangeKey,
  noteText,
  onNoteChange,
  onSave,
  onDelete,
  allNotes,
  awaitingEnd,
}) {
  const textareaRef = useRef(null);
  const savedEntries = Object.entries(allNotes);

  const placeholderText = awaitingEnd
    ? "Finish selecting a range first…"
    : currentRangeKey
    ? "Add a note for this date range…"
    : "Click any day to select a range, then jot down a note…";

  const canSave = !!currentRangeKey && noteText.trim().length > 0;

  return (
    <div className="notes-section">
      <div className="notes-section__header">
        <div className="notes-section__title">
          {currentRangeKey ? "Notes for Selection" : "Monthly Notes"}
        </div>
        {savedEntries.length > 0 && (
          <div className="notes-section__count">
            {savedEntries.length} saved {savedEntries.length === 1 ? "note" : "notes"}
          </div>
        )}
      </div>

      <textarea
        ref={textareaRef}
        className="notes-textarea"
        value={noteText}
        onChange={(e) => onNoteChange(e.target.value)}
        placeholder={placeholderText}
        rows={3}
        aria-label="Note for selected date range"
        disabled={!currentRangeKey}
      />

      <div className="notes-section__footer">
        <div className="notes-section__hint">
          {currentRangeKey
            ? "Note saved to selected range"
            : "Select a date range to attach a note"}
        </div>
        <button
          className={`save-btn ${canSave ? "save-btn--active" : "save-btn--disabled"}`}
          onClick={onSave}
          disabled={!canSave}
          aria-label="Save note"
        >
          Save
        </button>
      </div>

      {/* Saved notes list */}
      {savedEntries.length > 0 && (
        <div className="saved-notes" aria-label="Saved notes">
          {savedEntries.map(([key, text]) => {
            const [start, end] = key.split("_");
            const isSame = start === end;
            return (
              <div key={key} className="saved-note-item">
                <div className="saved-note-item__content">
                  <div className="saved-note-item__range">
                    {isSame
                      ? formatDateKey(start)
                      : `${formatDateKey(start)} → ${formatDateKey(end)}`}
                  </div>
                  <div className="saved-note-item__text" title={text}>
                    {text}
                  </div>
                </div>
                <button
                  className="delete-note-btn"
                  onClick={() => onDelete(key)}
                  title="Delete note"
                  aria-label={`Delete note for ${key}`}
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
