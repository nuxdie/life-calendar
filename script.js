/* ── Data ──────────────────────────────────────────── */

const birthDate = new Date("1991-04-15");
const MS_WEEK = 604800000;

// Calendar days in Amsterdam, stored at UTC midnight so DST never shifts a week.
function dateUTC(year, month, day) {
  return new Date(Date.UTC(year, month, day));
}

const today = new Date(new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Amsterdam", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date()) + "T00:00:00Z");
const weeksLived = Math.floor((today - birthDate) / MS_WEEK);

const chapters = [
  { name: "Kindergarten", startDate: dateUTC(1997, 8, 1), endDate: dateUTC(1998, 7, 31), color: "#f6c453" },
  { name: "Elementary School", startDate: dateUTC(1998, 8, 1), endDate: dateUTC(1999, 5, 30), color: "#3ea66b" },
  { name: "Summer Vacation", startDate: dateUTC(1999, 6, 1), endDate: dateUTC(1999, 7, 31), color: "#f2db74" },
  { name: "Elementary School", startDate: dateUTC(1999, 8, 1), endDate: dateUTC(2000, 5, 30), color: "#3ea66b" },
  { name: "Summer Vacation", startDate: dateUTC(2000, 6, 1), endDate: dateUTC(2000, 7, 31), color: "#f2db74" },
  { name: "Elementary School", startDate: dateUTC(2000, 8, 1), endDate: dateUTC(2001, 5, 30), color: "#3ea66b" },
  { name: "Summer Vacation", startDate: dateUTC(2001, 6, 1), endDate: dateUTC(2001, 7, 31), color: "#f2db74" },
  { name: "Middle School", startDate: dateUTC(2001, 8, 1), endDate: dateUTC(2002, 5, 30), color: "#4b93d5" },
  { name: "Summer Vacation", startDate: dateUTC(2002, 6, 1), endDate: dateUTC(2002, 7, 31), color: "#f2db74" },
  { name: "Middle School", startDate: dateUTC(2002, 8, 1), endDate: dateUTC(2003, 5, 30), color: "#4b93d5" },
  { name: "Summer Vacation", startDate: dateUTC(2003, 6, 1), endDate: dateUTC(2003, 7, 31), color: "#f2db74" },
  { name: "Middle School", startDate: dateUTC(2003, 8, 1), endDate: dateUTC(2004, 5, 30), color: "#4b93d5" },
  { name: "Summer Vacation", startDate: dateUTC(2004, 6, 1), endDate: dateUTC(2004, 7, 31), color: "#f2db74" },
  { name: "Middle School", startDate: dateUTC(2004, 8, 1), endDate: dateUTC(2005, 5, 30), color: "#4b93d5" },
  { name: "Summer Vacation", startDate: dateUTC(2005, 6, 1), endDate: dateUTC(2005, 7, 31), color: "#f2db74" },
  { name: "Middle School", startDate: dateUTC(2005, 8, 1), endDate: dateUTC(2006, 5, 30), color: "#4b93d5" },
  { name: "Summer Vacation", startDate: dateUTC(2006, 6, 1), endDate: dateUTC(2006, 7, 31), color: "#f2db74" },
  { name: "College", startDate: dateUTC(2006, 8, 1), endDate: dateUTC(2007, 5, 30), color: "#8e78d5" },
  { name: "Summer Vacation", startDate: dateUTC(2007, 6, 1), endDate: dateUTC(2007, 7, 31), color: "#f2db74" },
  { name: "College", startDate: dateUTC(2007, 8, 1), endDate: dateUTC(2008, 5, 30), color: "#8e78d5" },
  { name: "Summer Vacation", startDate: dateUTC(2008, 6, 1), endDate: dateUTC(2008, 7, 31), color: "#f2db74" },
  { name: "College", startDate: dateUTC(2008, 8, 1), endDate: dateUTC(2009, 5, 30), color: "#8e78d5" },
  { name: "Summer Vacation", startDate: dateUTC(2009, 6, 1), endDate: dateUTC(2009, 7, 31), color: "#f2db74" },
  { name: "College", startDate: dateUTC(2009, 8, 1), endDate: dateUTC(2010, 5, 30), color: "#8e78d5" },
  { name: "Army", startDate: dateUTC(2010, 6, 1), endDate: dateUTC(2011, 5, 30), color: "#c55656" },
  { name: "Mechnikov Research Institute", startDate: dateUTC(2011, 9, 1), endDate: dateUTC(2014, 6, 31), color: "#6577c4" },
  { name: "Playflock", startDate: dateUTC(2014, 7, 1), endDate: dateUTC(2015, 7, 31), color: "#de6f9a" },
  { name: "Rambler & LiveJournal", startDate: dateUTC(2015, 7, 1), endDate: dateUTC(2017, 5, 30), color: "#d58e49" },
  { name: "Booking.com", startDate: dateUTC(2017, 7, 1), endDate: dateUTC(2024, 3, 30), color: "#3560b7" },
  { name: "Minecraft & YouTube", startDate: dateUTC(2024, 4, 1), endDate: dateUTC(2026, 3, 27), color: "#77bf85" },
  { name: "Courier work", startDate: dateUTC(2026, 3, 28), endDate: today, color: "#ff9348" }
];

const views = {
  Chapters: chapters,
  Projects: [
    { name: "InburgeringsHub", startDate: dateUTC(2023, 7, 6), endDate: today, color: "#b69dfc" }
  ],
  Places: [
    { name: "Russia", startDate: birthDate, endDate: dateUTC(2017, 6, 31), color: "#93a5da" },
    { name: "Netherlands", startDate: dateUTC(2017, 7, 1), endDate: today, color: "#ff9348" }
  ]
};
function birthday(age) {
  return dateUTC(birthDate.getUTCFullYear() + age, birthDate.getUTCMonth(), birthDate.getUTCDate());
}

function ageAt(day) {
  const age = day.getUTCFullYear() - birthDate.getUTCFullYear();
  return day < birthday(age) ? age - 1 : age;
}

function fmtDate(d) {
  return d.toLocaleDateString("en-US", { timeZone: "UTC", month: "short", year: "numeric" });
}
function renderHUD() {
  const age = ageAt(today);
  const pct = (100 * (today - birthDate) / (birthday(80) - birthDate)).toFixed(1);

  document.getElementById("hud-age").textContent = `${age} years`;
  document.getElementById("hud-detail").textContent =
    `${weeksLived.toLocaleString()} weeks \u00b7 ${pct}% of 80y`;
}

const grid = document.getElementById("grid");
const legend = document.getElementById("legend");
const nav = document.getElementById("views");
const detail = document.getElementById("detail");
const weeks = [];
let filter;

function element(tag, cls, text) {
  const node = document.createElement(tag);
  node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderGrid() {
  // A row contains every week starting at this age, sometimes 53.
  for (let age = 0; age < ageAt(today) + 6; age++) {
    const labelled = age % 5 === 0;
    grid.append(element("span", "yr", labelled ? birthday(age).getUTCFullYear() : ""));
    const next = Math.ceil((birthday(age + 1) - birthDate) / MS_WEEK);
    while (weeks.length < next) {
      const i = weeks.length;
      const start = new Date(+birthDate + i * MS_WEEK);
      const cell = element("div", i === weeksLived ? "w w-now" : "w");
      cell.dataset.week = i + 1;
      cell.dataset.date = start.toISOString().slice(0, 10);
      cell.dataset.age = i === weeksLived ? ageAt(today) : age;
      weeks.push({ cell, start });
      grid.append(cell);
    }
    grid.append(element("span", "ag", labelled ? age : ""));
  }
}

function showWeek({ cell, start }) {
  const current = cell.classList.contains("w-now");
  const date = start.toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
  detail.replaceChildren(
    element("span", "", current ? "This week" : "Week " + cell.dataset.week),
    element("span", "", date + " · age " + cell.dataset.age),
    element("strong", "", cell.dataset.event)
  );
}

function highlight(name) {
  filter = name;
  grid.classList.toggle("filtered", !!name);
  for (const { cell } of weeks) cell.classList.toggle("hl", cell.dataset.event === name);
  for (const row of legend.children) row.setAttribute("aria-pressed", row.dataset.name === name);
}

function showView(key) {
  for (const button of nav.children) button.setAttribute("aria-pressed", button.textContent === key);
  // A transition week takes the new chapter, including a midweek start.
  const events = views[key];
  const counts = new Map();
  for (const { cell, start } of weeks) {
    const end = Math.min(+today, +start + MS_WEEK - 1);
    const event = start > today ? null : events.findLast(e => e.startDate <= end && e.endDate >= start);
    cell.dataset.event = event?.name || "";
    cell.style.backgroundColor = event?.color || (start > today ? "var(--future)" : "var(--quiet)");
    if (event) counts.set(event.name, (counts.get(event.name) || 0) + 1);
  }
  legend.replaceChildren();
  for (const name of [...counts.keys()].reverse()) {
    const periods = events.filter(e => e.name === name);
    const first = periods[0], last = periods.at(-1);
    const row = element("button", "leg");
    row.dataset.name = name;
    const dot = element("span", "dot");
    dot.style.backgroundColor = first.color;
    const dates = first.label || [fmtDate(first.startDate), last.endDate === today ? "now" : fmtDate(last.endDate)].join(" – ");
    const share = (100 * counts.get(name) / (weeksLived + 1)).toFixed(1);
    row.append(dot, element("span", "name", name), element("span", "share", share + "%"), element("span", "meta", dates));
    row.addEventListener("click", () => highlight(filter === name ? null : name));
    legend.append(row);
  }
  highlight(null);
  showWeek(weeks[weeksLived]);
}

renderHUD();
renderGrid();
for (const key of Object.keys(views)) {
  const btn = element("button", "", key);
  btn.addEventListener("click", () => showView(key));
  nav.append(btn);
}
for (const event of ["pointerover", "click"]) {
  grid.addEventListener(event, e => {
    if (e.target.dataset.week) showWeek(weeks[e.target.dataset.week - 1]);
  });
}
grid.addEventListener("pointerleave", e => {
  if (e.pointerType === "mouse") showWeek(weeks[weeksLived]);
});
showView("Chapters");
