import { buildCalendarDays, toDateKey } from "./temple-calendar.mjs";

async function readJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("Unable to load " + url + " (" + response.status + ")");
  return response.json();
}

function renderCalendar(year, monthIndex, entries, todayKey) {
  const grid = document.getElementById("calendar-grid");
  const month = document.getElementById("calendar-month");
  if (!grid || !month) return;

  month.textContent = new Intl.DateTimeFormat("hi-IN", {
    month: "long",
    year: "numeric",
  }).format(new Date(year, monthIndex, 1));

  grid.replaceChildren();
  const cells = buildCalendarDays(year, monthIndex, entries, todayKey);
  for (const cell of cells) {
    if (!cell) {
      const blank = document.createElement("span");
      blank.className = "calendar-empty";
      blank.setAttribute("aria-hidden", "true");
      grid.append(blank);
      continue;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day" + (cell.special ? " is-special" : "");
    button.textContent = String(cell.day);
    button.dataset.date = cell.dateKey;
    button.setAttribute("role", "gridcell");
    if (cell.isToday) button.setAttribute("aria-current", "date");
    const label = [cell.dateKey, cell.hindiDate, cell.special].filter(Boolean).join(" — ");
    button.setAttribute("aria-label", label);
    if (cell.hindiDate) button.title = cell.hindiDate + (cell.special ? " — " + cell.special : "");
    grid.append(button);
  }
}

function renderHighlights(items) {
  const grid = document.getElementById("temple-highlights-grid");
  if (!grid) return;
  grid.replaceChildren();
  if (!Array.isArray(items) || items.length === 0) {
    const empty = document.createElement("p");
    empty.textContent = "मंदिर की झलकियाँ शीघ्र जोड़ी जाएँगी।";
    grid.append(empty);
    return;
  }

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "temple-highlight-card";
    const date = document.createElement("p");
    date.className = "temple-highlight-date";
    date.textContent = item.subtitle || item.dateLabel || item.date || "";
    const title = document.createElement("h3");
    title.textContent = item.title || "मंदिर की प्रमुख झलक";
    const description = document.createElement("p");
    description.textContent = item.description || "";
    card.append(date, title, description);
    grid.append(card);
  }
}

async function loadTempleHome() {
  const today = new Date();
  const todayKey = toDateKey(today);
  const englishDate = document.getElementById("english-date");
  const hindiDate = document.getElementById("hindi-date");
  const special = document.getElementById("today-special");
  const announcement = document.getElementById("announce-text");
  const footerLocation = document.getElementById("footer-location");

  if (footerLocation) footerLocation.textContent = "ड्रीम्स वीरोदय सोसाइटी, खराड़ी, पुणे";

  let calendarEntries = [];
  try {
    calendarEntries = await readJson("./data/hindu-calendar.json");
  } catch (error) {
    console.error(error);
  }

  const todayEntry = calendarEntries.find((entry) => entry.date === todayKey);
  if (englishDate) {
    englishDate.textContent = todayEntry?.englishDate || new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    }).format(today);
    englishDate.dateTime = todayKey;
  }
  if (hindiDate) hindiDate.textContent = todayEntry?.hindiDate || "हिन्दी पंचांग तिथि उपलब्ध नहीं है";
  if (special) special.textContent = todayEntry?.special || "आज के लिए कोई विशेष पर्व सूचना नहीं है।";

  try {
    const announcements = await readJson("./data/announcements.json");
    const daily = announcements.find((entry) => entry.date === todayKey);
    if (announcement && daily?.text) announcement.textContent = daily.text;
  } catch (error) {
    console.warn("Announcement data unavailable:", error);
  }

  let highlights = [];
  try {
    highlights = await readJson("./data/temple-highlights.json");
  } catch (error) {
    console.error(error);
  }
  renderHighlights(highlights);

  let displayedMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const draw = () => renderCalendar(displayedMonth.getFullYear(), displayedMonth.getMonth(), calendarEntries, todayKey);
  draw();

  document.getElementById("calendar-prev")?.addEventListener("click", () => {
    displayedMonth = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth() - 1, 1);
    draw();
  });
  document.getElementById("calendar-next")?.addEventListener("click", () => {
    displayedMonth = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth() + 1, 1);
    draw();
  });
}

window.loadTempleHome = loadTempleHome;
window.TempleHome = { buildCalendarDays, toDateKey };
