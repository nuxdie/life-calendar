// Only the encrypted files cross the network. The form has no named fields.
const dialog = get("access"), gate = get("gate"), pass = get("pass");
let attempt = 0;
get("open").onclick = () => {
  get("error").textContent = "";
  dialog.showModal();
  pass.focus();
};
get("cancel").onclick = () => dialog.close();
dialog.onclose = () => {
  pass.value = "";
  attempt++;
  get("unlock").disabled = false;
};
function clearView() {
  attempt++;
  pass.value = "";
  if (dialog.open) dialog.close();
  if (privateView) document.body.replaceChildren();
}
get("lock").onclick = () => { clearView(); location.reload(); };
window.addEventListener("pagehide", clearView);
window.addEventListener("pageshow", e => {
  if (e.persisted && privateView) location.reload();
});

async function readFile(url) {
  const response = await fetch(url, {
    cache:"no-store", credentials:"omit", redirect:"error",
    referrerPolicy:"no-referrer", signal:AbortSignal.timeout(9000)
  });
  if (!response.ok) throw Error();
  return new Uint8Array(await response.arrayBuffer());
}
// Money uses a 16-byte salt, 12-byte IV and an authenticated ciphertext.
// The separate calendar file has its own salt, IV and iteration count.
async function decrypt(material, bytes, iterations) {
  const key = await crypto.subtle.deriveKey({
    name:"PBKDF2", hash:"SHA-256", salt:bytes.slice(0,16), iterations
  }, material, {name:"AES-GCM",length:256}, false, ["decrypt"]);
  return new Uint8Array(await crypto.subtle.decrypt(
    {name:"AES-GCM",iv:bytes.slice(16,28)}, key, bytes.slice(28)
  ));
}
async function balances(material) {
  const file = await readFile("https://money.tsatsin.com/encrypted-sqlite.db");
  const buffer = await decrypt(material, file, 100000);
  let db;
  try {
    const SQL = await initSqlJs({wasmBinary:await readFile("sql-wasm.wasm")});
    db = new SQL.Database(buffer);
    return db.exec("SELECT date, worth FROM financial_data WHERE worth IS NOT NULL ORDER BY date")[0].values;
  } finally {
    db?.close();
    buffer.fill(0);
  }
}
gate.onsubmit = async e => {
  e.preventDefault();
  const id = ++attempt;
  get("unlock").disabled = true;
  get("error").textContent = "…";
  const raw = new TextEncoder().encode(pass.value);
  pass.value = "";
  try {
    const key = await crypto.subtle.importKey("raw",raw,"PBKDF2",false,["deriveKey"]);
    raw.fill(0);
    const plain = await decrypt(key, await readFile("layers.bin?v=1"), 600000);
    const data = JSON.parse(new TextDecoder().decode(plain));
    plain.fill(0);
    if (id !== attempt || !dialog.open) return;
    const records = await balances(key).catch(() => []);
    if (id !== attempt || !dialog.open) return;
    dialog.close();
    privateView = true;
    try {
      mount(data,records);
      get("lock").focus({preventScroll:true});
    } catch {
      clearView();
      location.reload();
    }
  } catch (error) {
    if (id !== attempt) return;
    get("error").textContent = error.name === "OperationError" ?
      "Try your Money password again." : "Couldn’t load the private data. Try again.";
    get("unlock").disabled = false;
    pass.focus();
  } finally { raw.fill(0); }
};

const expandedRows=19;
let expanded=false, moments=[], plot, points=[], target, selected;
function mount(data,records) {
  document.documentElement.classList.add("unlocked");
  get("open").hidden=true;
  for (const id of ["bar","scale","relationships","thread","value"]) get(id).hidden=false;
  get("scale").querySelector("b").hidden=!records.length;
  get("hint").hidden=!records.length;
  document.querySelectorAll(".axis .label span:not(:first-child)").forEach(s=>s.hidden=true);
  plot=make("div","plot");
  grid.append(plot);
  moments=data.moments;
  const entries=data.entries.map(r=>({...r,startDate:new Date(r.startDate),endDate:new Date(r.endDate)}));
  for (const w of weeks) {
    w.rel=entries.findLast(r=>r.startDate < +w.start+MS_WEEK && r.endDate >= w.start);
  }
  for(const [i,home] of homes.entries()) {
    home.first=home.first.age;
    home.last=homes[i+1]?.first.age ?? rows.length;
  }
  function jump(w) {inspect(w,true);reveal()}
  function rowLink(id,when,what,w) {
    const b=make("button","route");
    b.append(make("span","when",when),make("span","path",what));
    b.onclick=()=>jump(w);
    get(id).append(b);
  }
  const partners=[...new Set(entries.map(e=>e.name))].map((name,i)=>({
    kind:"rel",name,label:entries.find(e=>e.name===name).label,idx:i
  }));
  for (const k of partners) {
    const hits=weeks.filter(w=>matches(w,k));
    const tag=bind(make("button","person p"+k.idx,k.name),k);
    tag.title=k.label;
    tag.dataset.years=data.years[k.idx];
    rows[hits[0].age].row.append(tag);
    rowLink("people",k.name,k.label,hits[0]);
    if (!k.idx) {
      get("people").append(make("p","","Individual marks show memories and messages. The gaps and end date are unknown."));
      for (const [d,when,title] of moments) rowLink("people",when,title,weeks[Math.floor((new Date(d)-birthDate)/MS_WEEK)]);
    }
    for(const w of hits) {
      const strip=make("i","relation p"+k.idx);
      w.slot.append(strip);
      w.slot.dataset.partner=k.name;
      w.slot.closest(".row").classList.add("paired");
    }
  }
  get("people").prepend(make("p","","Dates are approximate."));
  for (const note of data.notes) get("people").append(make("p","",note));
  for (const {row,items,track} of rows) {
    if(track.querySelector(".project"))row.classList.add("withProject");
    if(items[0].age<expandedRows)row.classList.add("early");
  }
  get("fold").onclick=()=>fold(!expanded);
  plot.onpointermove=e=>{ if(e.pointerType==="mouse"){const r=nearest(e); if(r && Math.abs(r.y+plot.getBoundingClientRect().top-e.clientY)<16)inspect(r.w,false);else show(pinned,filter)} };
  plot.onpointerleave=()=>show(pinned,filter);
  plot.onclick=e=>{ const r=nearest(e);if(r && Math.abs(r.y+plot.getBoundingClientRect().top-e.clientY)<20)inspect(r.w,true) };
  points=records.filter(([d,v])=>Number.isFinite(v)&&new Date(d)>=birthDate&&new Date(d)<=today)
      .map(([d,v])=>({w:weeks[Math.floor((new Date(d)-birthDate)/MS_WEEK)],d:new Date(d),v}));
  get("status").textContent=points.length ? "Latest entry · "+date(points.at(-1).d) : "Money is unavailable. Showing relationships only.";
  select(null);
  active=undefined;
  show(pinned);
  fold(pinned.age<expandedRows);
}
const usd=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"});
function fold(open){
  expanded=open;
  grid.classList.toggle("folded",!open);
  get("fold").textContent=(open?"− ":"+ ")+startYear+"–"+(startYear+expandedRows-1);
  get("fold").setAttribute("aria-expanded",open);
  if(!open && pinned.age<expandedRows)inspect(weeks[weeksLived],true);
  layout();
}
function extras(w,key) {
  if(w.rel) {
    const m=moments[w.rel.index];
    detail.append(make("small","",w.rel.name+" · "+(m?m.slice(1).join(" · "):w.rel.label)));
  }
  if(key?.kind==="rel"){
    detail.replaceChildren(make("strong","",key.name+" · "+key.label));
    if(!key.idx) detail.append(make("small","","Individual marks show memories and messages. The gaps and end date are unknown."));
  }
  const i=points.findLastIndex(p=>p.w.i<=w.i);
  const rec=points[i];
  const value=get("value");
  value.replaceChildren();
  if(!points.length) return;
  if(!rec)value.textContent="No earlier entry";
  else {
    value.append(make("b","",usd.format(rec.v)),make("span","date",(w===rec.w?"":"Last recorded · ")+date(rec.d)));
  }
  if(selected)selected.classList.remove("chosen");
  selected=rec?.dot;
  selected?.classList.add("chosen");
  if(target) {
    target.style.top=(w.slot.closest(".row").offsetTop+w.slot.closest(".row").offsetHeight/2)+"px";
    target.style.display=w.slot.offsetWidth?"block":"none";
  }
}
function draw(){
  const yAt=i=>i>=rows.length?grid.offsetHeight:rows[i].row.offsetTop;
  for(const {button,first,last} of homes) {
    const y=first?yAt(first):0;
    button.style.top=y+1+"px";
    button.style.height=(yAt(last)-y-3)+"px";
  }
  plot.replaceChildren(); get("ticks").replaceChildren();
  if(!points.length) {
    return;
  }
  const width=plot.clientWidth,height=grid.offsetHeight;
  const min=Math.min(0,...points.map(p=>p.v)),max=Math.max(1,...points.map(p=>p.v));
  const x=v=>7+(v-min)/(max-min)*(width-14);
  const step=Math.pow(10,Math.floor(Math.log10(max-min)));
  const inc=[.1,.2,.25,.5,1,2,5,10].map(v=>v*step).find(v=>(max-min)/v < (width<185?2.8:5.2));
  for(let v=Math.ceil(min/inc)*inc;v<=max;v+=inc) {
    const line=make("i",v?"guide":"guide zero");
    line.style.left=x(v)+"px"; plot.append(line);
    if(v && (x(v)>width-16 || x(v)<16))continue;
    const lab=make("span","",Math.abs(v)>=1000?v/1000+"k":String(v));
    lab.style.left=line.style.left; get("ticks").append(lab);
  }
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("width",width); svg.setAttribute("height",height);plot.append(svg);
  let prev;
  for(const rec of points) {
    const {w,d,v}=rec;
    const r=rows[w.age];
    if(!r.row.offsetHeight)continue;
    rec.x=x(v);
    rec.y=yAt(w.age)+r.row.offsetHeight*(d-r.items[0].start)/(r.track.querySelectorAll(".week").length*MS_WEEK);
    if(prev) {
      const l=document.createElementNS(svg.namespaceURI,"line");
      for(const [a,n] of Object.entries({x1:prev.x,x2:rec.x,y1:prev.y,y2:rec.y}))l.setAttribute(a,n);
      if(d-prev.d>60*86400000)l.setAttribute("stroke-dasharray","2 3");
      svg.append(l);
    }
    const dot=make("i","point");
    dot.style.left=rec.x+"px";dot.style.top=rec.y+"px";
    dot.title=date(d)+" · "+usd.format(v);
    dot.dataset.date=d.toISOString().slice(0,10);
    plot.append(dot);rec.dot=dot;
    prev=rec;
  }
  for(const rec of [points.reduce((p,r)=>p.v>r.v?p:r),points.at(-1)]) {
    if(!rec.dot?.isConnected)continue;
    const label=make("span","amount",usd.format(rec.v).split(".")[0]);
    label.style[rec.x>width*.5?"right":"left"]=(rec.x>width*.5?width-rec.x+9:rec.x+9)+"px";
    label.style.top=rec.y+"px";
    plot.append(label);
  }
  target=make("div","rowFocus");plot.prepend(target);
  if(active)extrasRefresh();
}
function extrasRefresh(){const w=active,k=activeKey;active=undefined;show(w,k)}
function nearest(e) {
  const box=plot.getBoundingClientRect();
  const dist=p=>Math.hypot(p.x+box.left-e.clientX,2*(p.y+box.top-e.clientY));
  return points.filter(p=>p.dot?.isConnected).sort((a,b)=>dist(a)-dist(b))[0];
}
