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

// Trips are keyed by the Monday of each week, including brief visits.
const routes = [["May 2016", "Japan"], ["Dec 2016", "Dominican Republic"], ["Feb 2017", "Greece → Italy → Czechia → France → Italy → Latvia"], ["Mar 2017", "Switzerland"], ["Mar 2017", "Estonia → Latvia → Estonia"], ["May 2017", "Netherlands → France → Serbia"], ["Feb 2018", "Belgium"], ["Jul 2018", "Belgium"], ["Feb 2019", "UAE → Philippines → South Korea → Hong Kong → Macau → Malaysia → Myanmar → Singapore → Australia → New Zealand → UAE"], ["Feb 2020", "Germany → Mexico → Peru → Chile → Argentina → Brazil → Portugal"], ["Aug 2020", "Poland"], ["Sep 2020", "Italy"], ["Jul 2021", "Germany"], ["Oct 2021", "Qatar → Maldives → Qatar"], ["Dec 2021", "Denmark → Sweden → Norway"], ["Feb 2022", "Switzerland"], ["May 2022", "France → Italy"], ["Jun 2022", "Spain → Cuba → Spain"], ["Jul 2022", "Belgium → Luxembourg → Belgium"], ["Oct 2022", "Iceland"], ["Jan 2023", "France → Argentina → Uruguay → Falkland Islands → Antarctica → Argentina → Chile → Brazil → Portugal"], ["Aug 2023", "UK → Ireland → UK"], ["Aug 2024", "Italy"], ["Sep 2024", "Spain"]];
const visits = {"2016-05-30": [[0, "Japan"]],
  "2016-06-06": [[0, "Japan"]],
  "2016-12-19": [[1, "Dominican Republic"]],
  "2016-12-26": [[1, "Dominican Republic"]],
  "2017-01-02": [[1, "Dominican Republic"]],
  "2017-01-30": [[2, "Greece → Italy", "Connections · Greece → Italy"], [2, "Czechia"]],
  "2017-02-06": [[2, "Czechia"], [2, "France"], [2, "Italy → Latvia", "Connections · Italy → Latvia"]],
  "2017-02-27": [[3, "Switzerland"]],
  "2017-03-06": [[3, "Switzerland"]],
  "2017-03-20": [[4, "Estonia → Latvia → Estonia"]],
  "2017-05-08": [[5, "Netherlands"]],
  "2017-05-15": [[5, "Netherlands"], [5, "France"], [5, "Serbia"]],
  "2018-02-19": [[6, "Belgium"]],
  "2018-07-23": [[7, "Belgium"]],
  "2018-07-30": [[7, "Belgium"]],
  "2019-02-04": [[8, "UAE", "Stopover · UAE"]],
  "2019-02-11": [[8, "Philippines", "Stopover · Philippines"], [8, "South Korea"], [8, "Hong Kong"]],
  "2019-02-18": [[8, "Hong Kong"], [8, "Macau"], [8, "Malaysia", "Stopover · Malaysia"], [8, "Myanmar"]],
  "2019-02-25": [[8, "Myanmar"], [8, "Singapore"], [8, "Australia"]],
  "2019-03-04": [[8, "Australia"], [8, "New Zealand"], [8, "UAE", "Connection · UAE"]],
  "2020-02-03": [[9, "Germany", "Connection · Germany"], [9, "Mexico"]],
  "2020-02-10": [[9, "Peru"], [9, "Chile"]],
  "2020-02-17": [[9, "Chile"], [9, "Argentina"]],
  "2020-02-24": [[9, "Argentina"], [9, "Brazil"]],
  "2020-03-02": [[9, "Brazil"], [9, "Portugal", "Connection · Portugal"]],
  "2020-08-10": [[10, "Poland"]],
  "2020-09-28": [[11, "Italy"]],
  "2021-07-05": [[12, "Germany"]],
  "2021-10-11": [[13, "Qatar", "Connection · Qatar"], [13, "Maldives"]],
  "2021-10-18": [[13, "Maldives"]],
  "2021-10-25": [[13, "Maldives"], [13, "Qatar", "Connection · Qatar"]],
  "2021-12-13": [[14, "Denmark"]],
  "2021-12-20": [[14, "Denmark"], [14, "Sweden"], [14, "Norway"]],
  "2021-12-27": [[14, "Norway"]],
  "2022-02-21": [[15, "Switzerland"]],
  "2022-05-09": [[16, "France"]],
  "2022-05-16": [[16, "France"], [16, "Italy", "Connection · Italy"]],
  "2022-06-20": [[17, "Spain", "Connection · Spain"], [17, "Cuba"]],
  "2022-06-27": [[17, "Cuba"]],
  "2022-07-04": [[17, "Cuba"]],
  "2022-07-11": [[17, "Cuba"], [17, "Spain", "Connection · Spain"]],
  "2022-07-18": [[18, "Belgium", "Connection · Belgium"], [18, "Luxembourg"], [18, "Belgium", "Connection · Belgium"]],
  "2022-10-17": [[19, "Iceland"]],
  "2022-10-24": [[19, "Iceland"]],
  "2022-12-26": [[20, "France", "Connection · France"], [20, "Argentina"]],
  "2023-01-02": [[20, "Argentina"], [20, "Uruguay"], [20, "Falkland Islands"]],
  "2023-01-09": [[20, "Antarctica"], [20, "Argentina"]],
  "2023-01-16": [[20, "Chile"], [20, "Brazil", "Connection · Brazil"], [20, "Portugal", "Connection · Portugal"]],
  "2023-08-14": [[21, "UK"]],
  "2023-08-21": [[21, "UK"], [21, "Ireland"]],
  "2023-08-28": [[21, "Ireland"], [21, "UK"]],
  "2024-08-05": [[22, "Italy"]],
  "2024-08-12": [[22, "Italy"]],
  "2024-08-19": [[22, "Italy"]],
  "2024-09-23": [[23, "Spain"]],
  "2024-09-30": [[23, "Spain"]]};
const travelColor = "#51e1bf";
let chosenWeek;

function routeLabel(stops) {
  return stops.map(s => s[1]).join(" → ");
}

function showSelection() {
  showWeek(chosenWeek || weeks[weeksLived]);
  if (chosenWeek && matchMedia("(max-width:970px)").matches) {
    detail.scrollIntoView({block:"center"});
  }
}

function selectTrip(index) {
  const active = filter === index ? null : index;
  highlight(active);
  chosenWeek = active === null ? null : weeks.find(w => w.travel?.some(s => s[0] === index));
  showSelection();
}

function renderPlaces(events) {
  const tag = element("div", "places-note", "Home from the month shown. Mint marks weeks away, including short visits. Pick a trip to find it on the grid.");
  legend.append(tag);
  const homes = element("div", "homes");
  for (const [i, place] of events.entries()) {
    const row = element("button", "leg home");
    const dot = element("span", "dot");
    dot.style.backgroundColor = place.color;
    row.dataset.name = place.name;
    row.dataset.stay = "stay-" + i;
    row.append(dot, element("span", "name", place.name),
      element("span", "share", place.label || fmtDate(place.startDate)));
    row.addEventListener("click", () => {
      highlight(filter === row.dataset.stay ? null : row.dataset.stay);
      chosenWeek = filter ? weeks.find(w => w.cell.classList.contains("hl")) : null;
      showSelection();
    });
    homes.append(row);
  }
  legend.append(homes);
  const title = element("h2", "trip-heading", "Trips");
  const dot = element("span", "dot");
  dot.style.backgroundColor = travelColor;
  title.prepend(dot);
  legend.append(title);
  const list = element("div", "trips");
  for (let i = routes.length - 1; i >= 0; --i) {
    const [when, route] = routes[i];
    const row = element("button", "trip");
    row.dataset.trip = i;
    row.append(element("span", "share", when), element("span", "route", route));
    row.addEventListener("click", () => selectTrip(i));
    list.append(row);
  }
  legend.append(list);
}

function showWeek({ cell, start, travel }) {
  const current = cell.classList.contains("w-now");
  const date = start.toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
  detail.replaceChildren(
    element("span", "", current ? "This week" : "Week " + cell.dataset.week),
    element("span", "", date + " · age " + cell.dataset.age),
    element("strong", "", travel ? routeLabel(travel) : cell.dataset.event)
  );
  for (const note of new Set((travel || []).map(stop => stop[2]).filter(Boolean))) {
    detail.append(element("small", "", note));
  }
}

function highlight(name) {
  filter = name;
  grid.classList.toggle("filtered", name !== null);
  for (const { cell, travel } of weeks) {
    const hit = typeof name === "number" ? travel?.some(s => s[0] === name) : (cell.dataset.stay || cell.dataset.event) === name;
    cell.classList.toggle("hl", !!hit);
  }
  for (const row of legend.querySelectorAll("button")) {
    row.setAttribute("aria-pressed", row.dataset.trip !== undefined ? Number(row.dataset.trip) === name : (row.dataset.stay || row.dataset.name) === name);
  }
}

function showView(key) {
  for (const button of nav.children) button.setAttribute("aria-pressed", button.textContent === key);
  // A transition week takes the new chapter, including a midweek start.
  const events = views[key];
  const counts = new Map();
  chosenWeek = null;
  const places = key === "Places";
  legend.classList.toggle("places", places);
  for (const week of weeks) {
    const { cell, start } = week;
    delete cell.dataset.stay;
    week.travel = places && start <= today ? visits[cell.dataset.date] : null;
    if (week.travel) {
      cell.dataset.event = "Trip · " + routeLabel(week.travel);
      cell.style.backgroundColor = travelColor;
      continue;
    }
    const end = Math.min(+today, +start + MS_WEEK - 1);
    const event = start > today ? null : events.findLast(e => e.startDate <= end && e.endDate >= start);
    if (places && event) cell.dataset.stay = "stay-" + events.indexOf(event);
    cell.dataset.event = event?.name || "";
    cell.style.backgroundColor = event?.color || (start > today ? "var(--future)" : "var(--quiet)");
    if (event) counts.set(event.name, (counts.get(event.name) || 0) + 1);
  }
  legend.replaceChildren();
  if (places) renderPlaces(events);
  else for (const name of [...counts.keys()].reverse()) {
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
  if (e.pointerType === "mouse") showWeek(chosenWeek || weeks[weeksLived]);
});
showView("Chapters");
