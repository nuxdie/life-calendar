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
  { name: "College", startDate: dateUTC(2009, 8, 1), endDate: dateUTC(2010, 5, 20), color: "#8e78d5" },
  { name: "Army", startDate: dateUTC(2010, 5, 21), endDate: dateUTC(2011, 5, 20), color: "#c55656" },
  { name: "Looking for freelance work", startDate: dateUTC(2011, 5, 21), endDate: dateUTC(2011, 7, 22), color: "#77bf85" },
  { name: "Mechnikov Research Institute", startDate: dateUTC(2011, 7, 23), endDate: dateUTC(2014, 6, 31), color: "#6577c4" },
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
// Display names for the map. The trip index keeps every stop in order.
const captions = [
  "Japan", "Dominican Rep.", "Czechia & France", "Switzerland", "Baltics",
  "Netherlands, France & Serbia", "Belgium", "Belgium", "Asia & Oceania",
  "Mexico to Brazil", "Poland", "Italy", "Germany", "Maldives", "Scandinavia",
  "Switzerland", "France", "Cuba", "Luxembourg", "Iceland", "South America & Antarctica",
  "UK & Ireland", "Italy", "Spain"
];
const palette = [
  "#c78e4d", "#639d84", "#e7bb55", "#428e9c", "#7472a8", "#bb6357",
  "#648680", "#7087a0", "#b46589", "#b7824e", "#326da1", "#78994e", "#d45936"
];
const colors = new Map([...new Set(chapters.map(c => c.name))].map((name,i) => [name,palette[i]]));
const get = id => document.getElementById(id);
function make(tag, cls, text) {
  const node = document.createElement(tag);
  node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
let privateView = false;
const grid = get("grid"), detail = get("detail");
const weeks = [], rows = [], homes = [], keys = [];
const startYear = birthDate.getUTCFullYear();
const count = n => n.toLocaleString("en-US");
const formatDay = new Intl.DateTimeFormat("en-GB",{timeZone:"UTC",day:"numeric",month:"short",year:"numeric"});
const date = d => formatDay.format(d);
const share = n => (100*n/(weeksLived+1)).toFixed(1) + "%";
const range = e => fmtDate(e.startDate) + " – " + (e.endDate === today ? "now" : fmtDate(e.endDate));
const currentAge = ageAt(today);
const pct = (100 * (today - birthDate) / (birthday(80) - birthDate)).toFixed(1);
get("hud").textContent = currentAge + " years  ·  " + count(weeksLived) + " weeks  ·  " + pct + "% of 80y";
get("totals").textContent = routes.length + " trips · " + Object.keys(visits).length + " weeks";

// Put each Monday in exactly one row. The chapter that starts midweek wins.
for (let age=0; age<=currentAge; age++) {
  const row = make("div","row" + (age%5===0 ? " major" : "") + (age===currentAge ? " current" : ""));
  const track = make("div","track");
  const year = make("span","year",startYear + age);
  row.append(year,make("span","age",age),track);
  grid.append(row);
  const items = [], labels = [];
  rows.push({row,track,items,labels});
  const first = Math.ceil((birthday(age) - birthDate)/MS_WEEK);
  const limit = Math.ceil((birthday(age+1) - birthDate)/MS_WEEK);
  for (let i=first; i<limit; i++) {
    const start = new Date(+birthDate + i*MS_WEEK);
    const slot = make("div","week");
    const cell = make("span","w");
    slot.append(cell);
    track.append(slot);
    if (i>weeksLived) { slot.classList.add("future"); continue; }
    const end = Math.min(+today,+start+MS_WEEK-1);
    const at = events => events.findLast(e => e.startDate<=end && e.endDate>=start);
    const chapter = at(chapters), home = at(views.Places), project = at(views.Projects);
    const iso = start.toISOString().slice(0,10);
    const travel = visits[iso], trip = travel?.[0][0];
    const week = {i,start,age,slot,cell,chapter,home,project,travel,trip,col:i-first};
    weeks.push(week);
    items.push(week);
    cell.dataset.date = iso;
    cell.dataset.week = i+1;
    if (chapter) {
      cell.dataset.name = chapter.name;
      cell.style.setProperty("--color",colors.get(chapter.name));
    }
    if (i===weeksLived) cell.classList.add("now");
    if (travel) {
      const bead = make("i","dot");
      if (visits[new Date(+start+MS_WEEK).toISOString().slice(0,10)]?.[0][0] === trip)
        slot.classList.add("continues");
      slot.append(bead);
      bead.addEventListener("click", e => { e.stopPropagation(); choose(trip); });
      slot.dataset.trip = trip;
    }
  }
  track.addEventListener("pointermove", e => {
    if (e.pointerType==="mouse" && !e.target.closest(".project,.dot")) inspect(atPointer(e),false);
  });
  function atPointer(e) {
    const rect = track.getBoundingClientRect();
    return items[Math.floor(53*(e.clientX-rect.left)/rect.width)];
  }
  track.addEventListener("pointerleave",()=>show(pinned,filter));
  track.addEventListener("click", e => {
    const week = atPointer(e);
    if (week) inspect(week,true);
  });
  const active = items.filter(w => w.project);
  if (active.length) {
    const rule = make("button","project");
    rule.style.left = active[0].col/53*100+"%";
    rule.style.width = "calc(" + active.length/53*100+"% - 1px)";
    rule.setAttribute("aria-label",active[0].project.name);
    rule.tabIndex = -1;
    rule.onclick = e => { e.stopPropagation(); choose(active[0].project); };
    track.append(rule);
    row.style.paddingBottom = "5px";
  }
}
function bind(button,key) {
  keys.push({button,key});
  button.setAttribute("aria-pressed","false");
  button.onclick = () => choose(key,button);
  return button;
}
function matches(w,key) {
  return typeof key==="number" ? w.trip===key : typeof key==="string" ?
    w.chapter?.name===key : key===w.home || key===w.project || (key?.kind==="rel" && w.rel?.name===key.name);
}
for (const key of [...colors.keys(),...views.Projects]) {
  const hits = weeks.filter(w => matches(w,key));
  if (!hits.length) continue;
  const project = typeof key!=="string";
  const label = bind(make("button","label" + (project ? " project-name" : "")), key);
  const entry = make("span","entry");
  const swatch = make("i",project ? "line" : "swatch");
  if (!project) swatch.style.setProperty("--color",colors.get(key));
  entry.append(swatch,project ? key.name : key);
  label.append(entry,make("span","num",count(hits.length)),make("span","num",share(hits.length)));
  label.setAttribute("aria-label", (project ? key.name : key) + ", " + hits.length + " weeks, " + share(hits.length));
  let r = hits[0].age;
  while (rows[r]?.row.querySelector(".label")) r++;
  rows[r]?.row.append(label);
}
for (const home of views.Places) {
  const hits = weeks.filter(w => matches(w,home));
  if (!hits.length) continue;
  const button = bind(make("button","home",home.name),home);
  grid.append(button);
  const first = hits[0];
  homes.push({button,first});
  if (first.i) {
    const move = make("span","move",fmtDate(home.startDate));
    move.style.left = first.col/53*100+"%";
    rows[first.age].track.append(move);
  }
}
routes.forEach(([when,route],i) => {
  const line = bind(make("button","route"),i);
  line.append(make("span","when",when),make("span","path",route));
  get("routes").append(line);
  for (const {row,items,labels} of rows) {
    const hits = items.filter(w => w.trip===i);
    if (!hits.length) continue;
    const label = bind(make("button","trip-label",captions[i] || route),i);
    label.dataset.id = i;
    label.setAttribute("aria-label",when+" · "+route);
    row.append(label);
    labels.push({label,hits});
  }
});

// Pack trip names next to their dots. Use a second line only for a cluster.
// Keep the text and all other marks out of the occupied week columns.
function layout() {
  const narrow = matchMedia("(max-width:820px)").matches;
  const phone = matchMedia("(max-width:540px)").matches;
  get("months").replaceChildren();
  for (let m=0;m<13;m++) {
    if (phone && m%2) continue;
    const d = dateUTC(startYear,3+m, m===0 ? 23 : m===12 ? 7 : 15);
    const month = make("span","",fmtDate(d).slice(0,3));
    month.style.left = (d-birthDate)/MS_WEEK/53*100+"%";
    get("months").append(month);
  }
  for (const {row,track,labels} of rows) {
    const size = track.getBoundingClientRect().width;
    const pitch = size/53;
    const mark = track.querySelector(".move");
    const limit = privateView ? size : size + (narrow ? 0 : Math.min(115,row.clientWidth-track.offsetLeft-size-5));
    const gap = phone ? 3 : 5;
    const occupied = [];
    if (mark) {
      const l = mark.offsetLeft;
      occupied.push([l-gap,l+mark.offsetWidth+gap]);
    }
    const names = labels.map(({label,hits})=>{
      label.textContent = phone && hits[0].trip===5 ? "Europe" : captions[hits[0].trip];
      const left = pitch*(hits[0].col+.5)-1;
      const right = pitch*(hits.at(-1).col+.5)-1;
      const pin = (left+right)/2;
      const width = Math.ceil(label.getBoundingClientRect().width);
      occupied.push([left-gap,right+gap]);
      return {label,width,pin,left,right};
    });
    function available(x,width,boxes) {
      return x>=0 && x+width<=limit && boxes.every(([a,b])=>x+width<=a-1 || x>=b+1);
    }
    const above = [];
    for (const item of names) {
      const {label,left,right,width,pin} = item;
      const after = right+gap+2, before = left-gap-2-width;
      const x = [after,before].find(x => available(x,width,occupied));
      if (x!==undefined) {
        occupied.push([x-gap*2,x+width+gap*2]);
        item.x=x;
        item.tier=0;
      } else {
        above.push(item);
      }
    }
    // Place upper names in order with stems only through unoccupied space.
    const shelves = [];
    for (const [j,item] of above.entries()) {
      const {pin,width} = item;
      let tier=0;
      for (;;tier++) {
        const shelf = shelves[tier] || [];
        const low = Math.max(0,pin-width+1);
        // Do not run a later stem through this label. Short close trips
        // form a staircase with the first name extending to the left.
        const edge = above[j+1] ? above[j+1].pin-3 : limit;
        const high = Math.min(pin-3,edge-width);
        const options = [Math.min(high,Math.max(low,pin-width/2)),low,high,...shelf.map(box=>box[1]+1)];
        const x=options.find(x=>x>=low && x<=high && available(x,width,shelf));
        if (x!==undefined || tier>=above.length) {
          item.x=x ?? Math.max(0,high);
          item.tier=tier+1;
          shelf.push([item.x-gap,item.x+width+gap]);
          shelves[tier]=shelf;
          break;
        }
      }
    }
    for (const {label,x,tier,pin} of names) {
      label.style.left = track.offsetLeft + x + "px";
      label.style.bottom = privateView ? (row.offsetHeight-track.offsetTop+tier*14)+"px" : track.offsetHeight + tier*14 + (track.querySelector(".project") ? 5 : 0) + "px";
      label.style.setProperty("--pin",pin-x+"px");
      label.style.setProperty("--stem",tier ? (tier*14-10)+"px" : "0");
    }
    track.style.marginTop = labels.length ? 15+shelves.length*14+"px" : "0";
    for (const axis of row.querySelectorAll(narrow ? ".year,.age" : ".year,.age,.label"))
      axis.style.marginTop=track.style.marginTop;
    const label=row.querySelector(".label");
    if (narrow && label) label.style.marginTop="0";
    row.style.paddingTop=narrow && label ? "3px" : "";
  }
  if (privateView) return draw();
  for (const [j,{button,first}] of homes.entries()) {
    const y = j ? rows[first.age].track.offsetTop+rows[first.age].row.offsetTop : 0;
    const following = homes[j+1]?.first;
    const bottom = following ? rows[following.age].track.offsetTop+rows[following.age].row.offsetTop : grid.offsetHeight;
    button.style.top = y+1+"px";
    button.style.height = bottom-y-4+"px";
  }
}
layout();
window.addEventListener("resize",layout);
document.fonts.ready.then(layout);

let pinned = weeks[weeksLived], active, activeKey, filter=null;
function tripNotes(id) {
  return [...new Set(weeks.filter(w=>w.trip===id).flatMap(w=>w.travel.map(stop=>stop[2]).filter(Boolean)))];
}
function show(w,key=null) {
  if (active===w && activeKey===key) return;
  activeKey=key;
  active?.slot.classList.remove("active");
  active=w;
  w.slot.classList.add("active");
  const title = w.i===weeksLived ? "This week" : "Week "+count(w.i+1);
  const age = w.i===weeksLived ? currentAge : w.age;
  const line = make("span","date",title+" · "+date(w.start)+" · age "+age);
  const summary = [w.chapter?.name || "No chapter recorded",w.home?.name,w.project?.name].filter(Boolean);
  detail.replaceChildren(line,make("strong","",summary.join(" · ")));
  if (typeof key==="number") {
    const notes = tripNotes(key);
    line.textContent = routes[key][0]+" · "+summary.join(" · ");
    detail.replaceChildren(line,make("strong","",routes[key][1]));
    if (notes.length) detail.append(make("small","",notes.join(" · ")));
  } else if (w.travel) {
    detail.append(make("small","",w.travel.map(stop => stop[2] ? "("+stop[2]+")" : stop[1]).join(" → ")));
  }
  if (typeof key==="string" || (key && typeof key==="object" && key.kind!=="rel")) {
    const events = typeof key==="string" ? chapters.filter(c => c.name===key) : [key];
    const last = events.at(-1);
    const total = weeks.filter(item => matches(item,key)).length;
    line.textContent = range({startDate:events[0].startDate,endDate:last.endDate}) +
      " · " + count(total) + " weeks · " + share(total);
    detail.replaceChildren(line,make("strong","",typeof key==="string" ? key : key.name));
  }
  if (privateView) extras(w,key);
  get("prev").disabled = !w.i;
  get("next").disabled = w.i===weeksLived;
}
function select(key) {
  filter=key;
  grid.classList.toggle("filtered",key!==null);
  for (const w of weeks) w.slot.classList.toggle("hit",key!==null && matches(w,key));
  for (const k of keys) k.button.setAttribute("aria-pressed",k.key===key);
}
function choose(key,source) {
  select(filter===key ? null : key);
  pinned = filter===null ? weeks[weeksLived] : weeks.find(w=>matches(w,key));
  if (privateView && pinned.age<expandedRows && !expanded) fold(true);
  show(pinned,filter);
  if (source?.classList.contains("route") && filter!==null) reveal();
}
function inspect(w,save) {
  if (!w) return;
  if (save) {
    pinned=w;
    if (filter!==null) select(null);
  }
  show(w);
}
// A phone may redirect a tap to a nearby button. Resolve a stationary
// tap on a week at its original coordinates and leave scrolling alone.
let touch;
grid.addEventListener("touchstart", e => {
  touch=e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
grid.addEventListener("touchcancel",()=>{ touch=null; });
grid.addEventListener("touchend", e => {
  const start=touch;
  touch=null;
  const end=e.changedTouches[0];
  if (!start || !e.cancelable || e.touches.length ||
      Math.hypot(end.clientX-start.clientX,end.clientY-start.clientY)>7) return;
  const target=document.elementFromPoint(start.clientX,start.clientY);
  const number=target?.closest(".week")?.querySelector(".w")?.dataset.week;
  if (!number || target.closest(".dot")) return;
  e.preventDefault();
  inspect(weeks[number-1],true);
},{passive:false});
function reveal() {
  if (privateView && pinned.age<expandedRows && !expanded) fold(true);
  const r = pinned.slot.getBoundingClientRect();
  if (r.top<30 || r.bottom>get("reader").getBoundingClientRect().top)
    pinned.slot.scrollIntoView({block:"center"});
}

function step(delta) {
  inspect(weeks[Math.min(weeksLived,Math.max(0,pinned.i+delta))],true);
  reveal();
}
get("prev").onclick=()=>step(-1);
get("next").onclick=()=>step(1);
get("reset").onclick=()=>{ inspect(weeks[weeksLived],true); reveal(); };
document.addEventListener("keydown",e=>{
  if (e.target.closest("dialog")) return;
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const row = rows[pinned.age + (e.key==="ArrowUp" ? -1 : 1)];
  const adjacent = row?.items[pinned.col] || row?.items.at(-1);
  const vertical = adjacent ? adjacent.i-pinned.i : 0;
  const delta = {ArrowLeft:-1,ArrowRight:1,ArrowUp:vertical,ArrowDown:vertical}[e.key];
  if (delta!==undefined) { e.preventDefault(); step(delta); }
  if (e.key==="Escape") inspect(weeks[weeksLived],true);
});
show(pinned);
