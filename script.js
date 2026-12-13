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

const lifeEvents = [
  { name: "Kindergarten", startDate: dateUTC(1997, 8, 1), endDate: dateUTC(1998, 7, 31), color: "#f6c453", icon: "pencil" },
  { name: "Elementary School", startDate: dateUTC(1998, 8, 1), endDate: dateUTC(1999, 5, 30), color: "#3ea66b", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(1999, 6, 1), endDate: dateUTC(1999, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Elementary School", startDate: dateUTC(1999, 8, 1), endDate: dateUTC(2000, 5, 30), color: "#3ea66b", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2000, 6, 1), endDate: dateUTC(2000, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Elementary School", startDate: dateUTC(2000, 8, 1), endDate: dateUTC(2001, 5, 30), color: "#3ea66b", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2001, 6, 1), endDate: dateUTC(2001, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Middle School", startDate: dateUTC(2001, 8, 1), endDate: dateUTC(2002, 5, 30), color: "#4b93d5", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2002, 6, 1), endDate: dateUTC(2002, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Middle School", startDate: dateUTC(2002, 8, 1), endDate: dateUTC(2003, 5, 30), color: "#4b93d5", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2003, 6, 1), endDate: dateUTC(2003, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Middle School", startDate: dateUTC(2003, 8, 1), endDate: dateUTC(2004, 5, 30), color: "#4b93d5", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2004, 6, 1), endDate: dateUTC(2004, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Middle School", startDate: dateUTC(2004, 8, 1), endDate: dateUTC(2005, 5, 30), color: "#4b93d5", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2005, 6, 1), endDate: dateUTC(2005, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "Middle School", startDate: dateUTC(2005, 8, 1), endDate: dateUTC(2006, 5, 30), color: "#4b93d5", icon: "book" },
  { name: "Summer Vacation", startDate: dateUTC(2006, 6, 1), endDate: dateUTC(2006, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "College", startDate: dateUTC(2006, 8, 1), endDate: dateUTC(2007, 5, 30), color: "#8e78d5", icon: "graduation" },
  { name: "Summer Vacation", startDate: dateUTC(2007, 6, 1), endDate: dateUTC(2007, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "College", startDate: dateUTC(2007, 8, 1), endDate: dateUTC(2008, 5, 30), color: "#8e78d5", icon: "graduation" },
  { name: "Summer Vacation", startDate: dateUTC(2008, 6, 1), endDate: dateUTC(2008, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "College", startDate: dateUTC(2008, 8, 1), endDate: dateUTC(2009, 5, 30), color: "#8e78d5", icon: "graduation" },
  { name: "Summer Vacation", startDate: dateUTC(2009, 6, 1), endDate: dateUTC(2009, 7, 31), color: "#f2db74", icon: "sun" },
  { name: "College", startDate: dateUTC(2009, 8, 1), endDate: dateUTC(2010, 5, 30), color: "#8e78d5", icon: "graduation" },
  { name: "Army", startDate: dateUTC(2010, 6, 1), endDate: dateUTC(2011, 5, 30), color: "#c55656", icon: "shield" },
  { name: "Mechnikov Research Institute", startDate: dateUTC(2011, 9, 1), endDate: dateUTC(2014, 6, 31), color: "#6577c4", icon: "flask" },
  { name: "Playflock", startDate: dateUTC(2014, 7, 1), endDate: dateUTC(2015, 7, 31), color: "#de6f9a", icon: "gamepad" },
  { name: "Rambler & LiveJournal", startDate: dateUTC(2015, 7, 1), endDate: dateUTC(2017, 5, 30), color: "#d58e49", icon: "globe" },
  { name: "Booking.com", startDate: dateUTC(2017, 7, 1), endDate: dateUTC(2024, 4, 31), color: "#3560b7", icon: "plane" },
  { name: "AI Freelance", startDate: dateUTC(2023, 2, 1), endDate: today, color: "#3a9156", icon: "cpu" },
  { name: "InburgeringsHub", startDate: dateUTC(2023, 7, 6), endDate: today, color: "#b69dfc" },
  { name: "Courier work", startDate: dateUTC(2026, 3, 28), endDate: today, color: "#ff9348" },
];

/* ── Helpers ───────────────────────────────────────── */

function birthday(age) {
  return dateUTC(birthDate.getUTCFullYear() + age, birthDate.getUTCMonth(), birthDate.getUTCDate());
}

function ageAt(day) {
  const age = day.getUTCFullYear() - birthDate.getUTCFullYear();
  return day < birthday(age) ? age - 1 : age;
}

function weekInfo(index) {
  const weekDate = new Date(birthDate.getTime() + index * MS_WEEK);
  const end = Math.min(today.getTime(), weekDate.getTime() + MS_WEEK - 1);
  const events = weekDate > today ? [] :
    lifeEvents.filter(e => e.startDate <= end && e.endDate >= weekDate);
  return { weekDate, events };
}

function weekColor(events) {
  if (!events.length) return "var(--empty)";
  if (events.length === 1) return events[0].color;
  const step = 100 / events.length;
  const bands = events.map((e, i) => `${e.color} ${i * step}% ${(i + 1) * step}%`);
  return `linear-gradient(to bottom, ${bands.join(", ")})`;
}

function dur(ms) {
  const mo = Math.round(ms / (MS_WEEK * 4.345));
  const y = Math.floor(mo / 12), m = mo % 12;
  if (y === 0) return `${m}mo`;
  if (m === 0) return `${y}y`;
  return `${y}y ${m}mo`;
}

function fmtDate(d) {
  return d.toLocaleDateString("en-US", { timeZone: "UTC", month: "short", year: "numeric" });
}

/* ── HUD ───────────────────────────────────────────── */

function renderHUD() {
  const age = ageAt(today);
  const pct = (100 * (today - birthDate) / (birthday(80) - birthDate)).toFixed(1);

  document.getElementById("hud-age").textContent = `${age} years`;
  document.getElementById("hud-detail").textContent =
    `${weeksLived.toLocaleString()} weeks \u00b7 ${pct}% of 80y`;
}

/* ── Legend ─────────────────────────────────────────── */

let activeFilter = null;

function renderLegend() {
  // One filter per phase, with the current ones first.
  const groups = new Map();
  for (const ev of lifeEvents) {
    if (!groups.has(ev.name)) groups.set(ev.name, { ...ev, duration: 0 });
    const group = groups.get(ev.name);
    group.endDate = ev.endDate;
    group.duration += ev.endDate - ev.startDate;
  }
  const events = [...groups.values()].sort((a, b) => b.endDate - a.endDate);
  const inner = document.getElementById("legend-inner");

  inner.innerHTML = events.map(ev => {
    const pct = (100 * ev.duration / (today - birthDate)).toFixed(1);
    return `<div class="leg" data-name="${ev.name}">
      <div class="leg-dot" style="background:${ev.color}"></div>
      <div class="leg-text">
        <div class="leg-name">${ev.name}</div>
        <div class="leg-meta">${fmtDate(ev.startDate)} — ${ev.endDate === today ? "now" : fmtDate(ev.endDate)} \u00b7 ${dur(ev.duration)}</div>
      </div>
      <div class="leg-pct">${pct}%</div>
    </div>`;
  }).join("");

  inner.addEventListener("click", e => {
    const leg = e.target.closest(".leg");
    if (!leg) return;
    const name = leg.dataset.name;
    const grid = document.getElementById("grid");

    if (activeFilter === name) {
      activeFilter = null;
      grid.classList.remove("filtered");
      inner.querySelectorAll(".leg").forEach(l => l.classList.remove("active"));
      grid.querySelectorAll(".w.hl").forEach(w => w.classList.remove("hl"));
    } else {
      activeFilter = name;
      inner.querySelectorAll(".leg").forEach(l =>
        l.classList.toggle("active", l.dataset.name === name)
      );
      grid.classList.add("filtered");
      grid.querySelectorAll(".w").forEach(w =>
        w.classList.toggle("hl", w.dataset.event.split("|").includes(name))
      );
    }
  });

  // Toggle drawer
  const drawer = document.getElementById("legend-drawer");
  const btn = document.getElementById("legend-toggle");
  btn.addEventListener("click", () => {
    document.getElementById("tip").hidden = true;
    const showing = !drawer.hidden;
    drawer.hidden = showing;
    btn.classList.toggle("active", !showing);
  });
}

/* ── Grid ──────────────────────────────────────────── */

function renderGrid() {
  const grid = document.getElementById("grid");
  const tip = document.getElementById("tip");
  const totalYears = ageAt(today) + 6;
  const startYear = birthDate.getUTCFullYear();

  const frag = document.createDocumentFragment();
  let nowEl = null;

  for (let y = 0; y < totalYears; y++) {
    const yr = startYear + y;

    // Year label
    const label = document.createElement("div");
    label.className = "yr";
    if (y % 5 === 0) label.classList.add(y % 10 === 0 ? "decade" : "show");
    label.textContent = yr;
    label.style.gridRow = y + 1;
    frag.appendChild(label);

    // A row contains every week starting at this age, sometimes 53.
    const first = Math.ceil((birthday(y) - birthDate) / MS_WEEK);
    const next = Math.ceil((birthday(y + 1) - birthDate) / MS_WEEK);
    for (let idx = first; idx < next; idx++) {
      const { weekDate, events } = weekInfo(idx);
      const isPast = idx <= weeksLived;

      const cell = document.createElement("div");
      cell.className = "w";
      cell.style.gridColumn = idx - first + 2;
      cell.style.gridRow = y + 1;

      if (isPast) {
        cell.style.background = weekColor(events);
      } else {
        cell.style.background = "var(--future)";
      }

      if (idx === weeksLived) {
        cell.classList.add("w-now");
        nowEl = cell;
      }

      cell.dataset.week = String(idx + 1);
      cell.dataset.date = weekDate.toISOString().slice(0, 10);
      cell.dataset.event = events.map(ev => ev.name).join("|");
      cell.dataset.past = String(isPast);
      cell.dataset.age = idx === weeksLived ? ageAt(today) : y;

      frag.appendChild(cell);
    }

    // Age label
    if (y % 5 === 0) {
      const age = document.createElement("div");
      age.className = "ag show";
      age.textContent = y;
      age.style.gridColumn = 55;
      age.style.gridRow = y + 1;
      frag.appendChild(age);
    }
  }

  grid.appendChild(frag);

  // Scroll current week into view
  if (nowEl) {
    requestAnimationFrame(() => {
      nowEl.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Tooltip
  function showWeek(e) {
    const t = e.target;
    if (!t.classList.contains("w")) { tip.hidden = true; return; }

    const events = weekInfo(Number(t.dataset.week) - 1).events;
    const isPast = t.dataset.past === "true";
    const dateStr = t.dataset.date;

    tip.innerHTML =
      `<div class="tip-date">Week ${t.dataset.week} \u00b7 ${dateStr}</div>` +
      events.map(ev => `<div class="tip-event" style="color:${ev.color}">${ev.name}</div>`).join("") +
      `<div class="tip-sub">${t.classList.contains("w-now") ? "now" : isPast ? "past" : "future"} · age ${t.dataset.age}</div>`;

    tip.hidden = false;
    const x = e.clientX, y = e.clientY;
    tip.style.left = Math.max(4, Math.min(x + 14, window.innerWidth - tip.offsetWidth - 8)) + "px";
    tip.style.top = (y + tip.offsetHeight + 20 > window.innerHeight ? y - tip.offsetHeight - 12 : y + 14) + "px";
  }

  grid.addEventListener("mousemove", showWeek);
  grid.addEventListener("click", showWeek);
  grid.addEventListener("mouseleave", () => { tip.hidden = true; });
}

/* ── Init ──────────────────────────────────────────── */

renderHUD();
renderLegend();
renderGrid();
