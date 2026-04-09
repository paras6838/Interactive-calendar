import { useState, useEffect, useCallback } from "react";
import {
  toDateKey,
  keyToDate,
  buildMonthCells,
  todayKey,
  rangeKey,
} from "../utils/dateUtils";

const STORAGE_KEY = "wall-calendar-notes";

// gets notes from user 
function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// saves notes from user locally 
function persistNotes(notes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
   
  }
}
// main hook start here
export function useCalendar() {
  const now = new Date();
  const today = todayKey();

  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  // Range selection
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [awaitingEnd, setAwaitingEnd] = useState(false);
  const [hoverDay, setHoverDay] = useState(null);

  // Notes — initialised from localStorage
  const [allNotes, setAllNotes] = useState(loadNotes);
  const [noteText, setNoteText] = useState("");

  // Month flip animation
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState("next");

  const cells = buildMonthCells(year, month);
  const currentRangeKey = rangeKey(startDate, endDate);

  // Sync noteText when range changes
  useEffect(() => {
    if (currentRangeKey && allNotes[currentRangeKey]) {
      setNoteText(allNotes[currentRangeKey]);
    } else {
      setNoteText("");
    }
  }, [currentRangeKey]);

  // Persist notes whenever they change
  useEffect(() => {
    persistNotes(allNotes);
  }, [allNotes]);

  // Navigation 

  const goToPrev = useCallback(() => {
  setFlipDirection("prev");
  setIsFlipping(true);

  setTimeout(() => {
    setMonth((m) => m === 0 ? 11 : m - 1);
    setYear((y) => (month === 0 ? y - 1 : y));

    setIsFlipping(false);
  }, 300);
}, [month]);

  const goToNext = useCallback(() => {
  setFlipDirection("next");
  setIsFlipping(true);

  setTimeout(() => {
    setMonth((m) => (m === 11 ? 0 : m + 1));
    setYear((y) => (month === 11 ? y + 1 : y));

    setIsFlipping(false);
  }, 300);
}, [month]);

  const goToToday = useCallback(() => {
    setFlipDirection("next");
    setIsFlipping(true);
    setTimeout(() => {
      setYear(now.getFullYear());
      setMonth(now.getMonth());
      setIsFlipping(false);
    }, 300);
  }, []);

  //Day Selection 

  const handleDayClick = useCallback(
    (day) => {
      if (!day) return;
      const key = toDateKey(year, month, day);

      if (!awaitingEnd) {
        setStartDate(key);
        setEndDate(null);
        setAwaitingEnd(true);
      } else {
        const start = keyToDate(startDate);
        const clicked = new Date(year, month, day);
        if (clicked < start) {
          setStartDate(key);
          setEndDate(startDate);
        } else if (clicked.getTime() === start.getTime()) {
          // Same day: treat as single-day selection
          setEndDate(key);
        } else {
          setEndDate(key);
        }
        setAwaitingEnd(false);
      }
    },
    [awaitingEnd, startDate, year, month]
  );

  const clearSelection = useCallback(() => {
    setStartDate(null);
    setEndDate(null);
    setAwaitingEnd(false);
    setHoverDay(null);
    setNoteText("");
  }, []);

  // Day State Resolver 

  const getDayState = useCallback(
    (day, cellIndex, allCells) => {
      if (!day) return "empty";
      const key = toDateKey(year, month, day);
      const isToday = key === today;

      if (key === startDate) return "start";
      if (key === endDate) return "end";

      if (startDate && endDate) {
        const d = keyToDate(key);
        const s = keyToDate(startDate);
        const e = keyToDate(endDate);
        if (d > s && d < e) {
          const prevCell = allCells[cellIndex - 1];
          const nextCell = allCells[cellIndex + 1];
          const prevKey = prevCell ? toDateKey(year, month, prevCell) : null;
          const nextKey = nextCell ? toDateKey(year, month, nextCell) : null;

          const isRowStart =
            cellIndex % 7 === 0 ||
            prevKey === startDate ||
            prevCell == null;
          const isRowEnd =
            cellIndex % 7 === 6 ||
            nextKey === endDate ||
            nextCell == null;

          if (isRowStart) return "between-start";
          if (isRowEnd) return "between-end";
          return "between";
        }
      }

      // Hover preview while awaiting end selection
      if (awaitingEnd && startDate && hoverDay) {
        const hKey = toDateKey(year, month, hoverDay);
        const d = keyToDate(key);
        const s = keyToDate(startDate);
        const h = keyToDate(hKey);
        const inPreview =
          (h >= s && d > s && d <= h) ||
          (h <= s && d <s && d >= h);
        if (inPreview) return "preview";
      }

      return isToday ? "today" : "normal";
    },
    [year, month, startDate, endDate, awaitingEnd, hoverDay, today]
  );

  // Notes 

  const saveNote = useCallback(() => {
    if (!currentRangeKey || !noteText.trim()) return;
    setAllNotes((prev) => ({ ...prev, [currentRangeKey]: noteText.trim() }));
  }, [currentRangeKey, noteText]);

  const deleteNote = useCallback(
    (key) => {
      setAllNotes((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
      if (key === currentRangeKey) setNoteText("");
    },
    [currentRangeKey]
  );

  return {
    year,
    month,
    today,
    cells,
    startDate,
    endDate,
    awaitingEnd,
    hoverDay,
    setHoverDay,
    noteText,
    setNoteText,
    allNotes,
    currentRangeKey,
    isFlipping,
    flipDirection,
    goToPrev,
    goToNext,
    goToToday,
    handleDayClick,
    clearSelection,
    getDayState,
    saveNote,
    deleteNote,
  };
}
