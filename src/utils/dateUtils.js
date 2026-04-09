export function daysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
} 

export function firstDayOfWeek(year, month) {
  return new Date(year, month, 1).getDay();
}
// date to string 
export function toDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
// string date to date
export function keyToDate(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

//
export function buildMonthCells(year, month) {
  const total = daysInMonth(year, month);
  const offset = firstDayOfWeek(year, month);
  const cells = [];

  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= total; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}

//key to UI
export function formatDateKey(key) {
  if (!key) return "";
  const d = keyToDate(key);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

//range of date
export function daysBetween(startKey, endKey) {
  if (!startKey || !endKey) return 0;
  const s = keyToDate(startKey);
  const e = keyToDate(endKey);
  return Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1;
}

// today date in string
export function todayKey() {
  const now = new Date();
  return toDateKey(now.getFullYear(), now.getMonth(), now.getDate());
}

//key for notes 
export function rangeKey(start, end) {
  if (!start) return null;
  return end ? `${start}_${end}` : `${start}_${start}`;
}

// check for holiday 
export function getHoliday(month, day, holidays) {
  const key = `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return holidays[key] || null;
}
