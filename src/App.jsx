
import { THEMES } from "./constants/themes";
import { useCalendar } from "./hooks/useCalendar";
import Header from "./components/Header";
import Calendar from "./components/Calendar";
import "./styles/calendar.css";
import { useEffect, useRef, useState } from "react";

/**
 * App — the root component.
 * Owns the dynamic CSS variable injection for theme switching
 * and wires the useCalendar hook to all child components.
 */
export default function App() {
  const rootRef = useRef(null);
  const [mode, setMode] = useState("dark");

  const {
    year,
    month,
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
    today,
    goToPrev,
    goToNext,
    goToToday,
    handleDayClick,
    clearSelection,
    getDayState,
    saveNote,
    deleteNote,
  } = useCalendar();

  const theme = THEMES[month];

  // Inject theme CSS variables on the root element
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    root.style.setProperty("--accent-primary", theme.accentPrimary);
    root.style.setProperty("--accent-second", theme.accentSecond);
    root.style.setProperty("--bg-from", theme.bgFrom);
    root.style.setProperty("--bg-mid", theme.bgMid);
    root.style.setProperty("--bg-to", theme.bgTo);
    root.style.setProperty("--orb-color", theme.orbColor);
    root.style.setProperty("--orb-color2", theme.orbColor2);

    // Also update document background for full-page coverage
   
  }, [month, theme]);

  useEffect(() => {
  const saved = localStorage.getItem("mode");
  if (saved) setMode(saved);
}, []);

useEffect(() => {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("mode", mode);
}, [mode]);

  return (
    <div className="app-wrapper" ref={rootRef}>
      {/* Ambient background orbs */}
      <div className="app-bg-orb app-bg-orb--1" aria-hidden="true" />
      <div className="app-bg-orb app-bg-orb--2" aria-hidden="true" />

      {/* Calendar card */}
      <main className="calendar-card" role="main" aria-label="Wall Calendar">
        <Header
          month={month}
          year={year}
          theme={theme}
          startDate={startDate}
          endDate={endDate}
          awaitingEnd={awaitingEnd}
          onPrev={goToPrev}
          onNext={goToNext}
          onToday={goToToday}
          onClearSelection={clearSelection}
          mode={mode}
  toggleMode={() => setMode(mode === "dark" ? "light" : "dark")}
        />

        <Calendar
          year={year}
          month={month}
          cells={cells}
          getDayState={getDayState}
          onDayClick={handleDayClick}
          onDayHover={setHoverDay}
          onDayLeave={() => setHoverDay(null)}
          isFlipping={isFlipping}
          flipDirection={flipDirection}
          currentRangeKey={currentRangeKey}
          noteText={noteText}
          onNoteChange={setNoteText}
          onSave={saveNote}
          onDelete={deleteNote}
          allNotes={allNotes}
          awaitingEnd={awaitingEnd}
        />
      </main>
    </div>
  );
}
