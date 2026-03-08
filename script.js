import { db, FS } from "./firebase.js";

const LS = {
  SHELTERS: "sr_shelters_v6",
  MANAGERS: "sr_managers_v6",
  SUPPLIERS: "sr_suppliers_v6",
  HUBS: "sr_hubs_v6",
  SESSION: "sr_session_v6",
  AREA: "sr_area_v6",
  MGR_SHELTER: "sr_mgr_selected_shelter_v6",
  SUP_HUB: "sr_sup_selected_hub_v6",
};

const nowISO = () => new Date().toISOString();
const fmtTime = (iso) => { try { return new Date(iso).toLocaleString(); } catch { return iso; } };
const escapeHTML = (s) => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");


const AREAS = [
  { id:"madipakkam",      name:"Madipakkam",      lat:12.9629, lng:80.1986, zoom:14 },
  { id:"sholinganallur",  name:"Sholinganallur",  lat:12.8993, lng:80.2279, zoom:14 },
  { id:"tambaram",        name:"Tambaram",        lat:12.9249, lng:80.1191, zoom:14 },
  { id:"porur",           name:"Porur",           lat:13.0359, lng:80.1588, zoom:14 },
  { id:"nungambakkam",    name:"Nungambakkam",    lat:13.0560, lng:80.2425, zoom:14 },
  { id:"anna_nagar",      name:"Anna Nagar",      lat:13.0878, lng:80.2102, zoom:14 },
  { id:"coimbatore",      name:"Coimbatore",      lat:11.0168, lng:76.9558, zoom:13 },
];
const areaById = (id) => AREAS.find(a=>a.id===id) || AREAS[0];
const getAreaId = () => localStorage.getItem(LS.AREA) || "madipakkam";
const setAreaId = (id) => localStorage.setItem(LS.AREA, id);

const ITEMS = [
  { id:"water_L", name:"Drinking Water", unit:"L",   perPersonPerDay: 3.0,  reorderDays: 1.0, essential:true },
  { id:"rice_kg", name:"Rice",          unit:"kg",  perPersonPerDay: 0.25, reorderDays: 2.0, essential:true },
  { id:"dal_kg",  name:"Dal",           unit:"kg",  perPersonPerDay: 0.08, reorderDays: 2.0, essential:true },
  { id:"oil_L",   name:"Cooking Oil",   unit:"L",   perPersonPerDay: 0.03, reorderDays: 3.0, essential:true },
  { id:"salt_kg", name:"Salt",          unit:"kg",  perPersonPerDay: 0.01, reorderDays: 7.0, essential:true },
  { id:"bisc_pk", name:"Biscuits",      unit:"pk",  perPersonPerDay: 0.30, reorderDays: 2.0, essential:false },

  { id:"blanket", name:"Blankets",      unit:"pcs", perPersonPerDay: 0.02, reorderDays: 5.0, essential:true },
  { id:"soap",    name:"Soap",          unit:"pcs", perPersonPerDay: 0.08, reorderDays: 3.0, essential:false },
  { id:"sanpad",  name:"Sanitary Pads", unit:"pk",  perPersonPerDay: 0.03, reorderDays: 7.0, essential:false },

  
  { id:"ors_pk",      name:"ORS",              unit:"pk",  perPersonPerDay: 0.05, reorderDays: 2.0, essential:true, medical:true },
  { id:"firstaid_kit",name:"First Aid Kits",   unit:"kit", perPersonPerDay: 0.01, reorderDays: 7.0, essential:true, medical:true },
  { id:"para_st",     name:"Paracetamol",      unit:"st",  perPersonPerDay: 0.02, reorderDays: 7.0, essential:true, medical:true },
];

function makeShelters(areaId, prefix, baseLat, baseLng, count){
  const offsets = [[0.006,0.004],[0.004,-0.003],[0.002,0.006],[0.001,-0.006],[-0.002,0.005],[-0.004,0.002]];
  const names = ["Govt School Shelter","Community Hall Shelter","Relief Camp Center","Temple Hall Shelter","Sports Complex Shelter","Clinic Aid Shelter"];
  const foodOpts = ["available","available","low","available","out"];
  const waterOpts = ["available","available","low","out"];
  const medOpts = ["available","limited","none","available"];
  
  // UPDATED: Changed paths to point to the root directory
  const shelterImages = ["./sh1.jpeg","./sh2.jpeg","./sh3.jpeg","./sh4.jpeg","./sh5.jpeg","./sh6.jpeg"];

  const res=[];
  for (let i=0;i<count;i++){
    const [dlat,dlng]=offsets[i%offsets.length];
    const total=40 + (i%5)*10;
    const occ=Math.min(total, 10+(i%8)*6);
    const inv={};
    for (const it of ITEMS){
      const baseDays = it.medical ? 5 : (it.essential ? 2 : 1);
      inv[it.id] = Math.max(Math.ceil(occ * it.perPersonPerDay * baseDays), it.medical ? 10 : 0);
    }

    res.push({
      id:`${prefix}${String(i+1).padStart(2,"0")}`,
      areaId,
      name:`${areaById(areaId).name} — ${names[i%names.length]}`,
      lat: baseLat + dlat,
      lng: baseLng + dlng,
      totalCapacity: total,
      occupied: occ,
      open: true,
      food: foodOpts[i%foodOpts.length],
      water: waterOpts[(i+1)%waterOpts.length],
      medical: medOpts[(i+2)%medOpts.length],
      inventory: inv,
      lastUpdated: nowISO(),
      image: shelterImages[i%shelterImages.length]
    });
  }
  return res;
}



const DEMO = {
  shelters: [
    ...makeShelters("madipakkam","MD",12.9629,80.1986,10),
    ...makeShelters("sholinganallur","SH",12.8993,80.2279,10),
    ...makeShelters("tambaram","TB",12.9249,80.1191,8),
    ...makeShelters("coimbatore","CB",11.0168,76.9558,8),
  ],
  managers: [
    { id:"M1", username:"mgr1", password:"manager123", name:"Shelter Manager 1", shelterId:"MD01" },
    { id:"M2", username:"mgr2", password:"manager123", name:"Shelter Manager 2", shelterId:"SH01" },
  ],
  hubs: [
    { id:"HUB_MD", name:"Madipakkam Stock Hub", areaId:"madipakkam", lat:12.9612, lng:80.2050, stock: Object.fromEntries(ITEMS.map(i=>[i.id, 2500])) },
    { id:"HUB_SH", name:"Sholinganallur Stock Hub", areaId:"sholinganallur", lat:12.9030, lng:80.2200, stock: Object.fromEntries(ITEMS.map(i=>[i.id, 2500])) },
    { id:"HUB_TB", name:"Tambaram Stock Hub", areaId:"tambaram", lat:12.9320, lng:80.1100, stock: Object.fromEntries(ITEMS.map(i=>[i.id, 2000])) },
    { id:"HUB_CB", name:"Coimbatore Stock Hub", areaId:"coimbatore", lat:11.0200, lng:76.9700, stock: Object.fromEntries(ITEMS.map(i=>[i.id, 3000])) },
  ],
  suppliers: [
    { id:"S1", username:"sup1", password:"supplier123", name:"Supplier 1", hubId:"HUB_MD" },
    { id:"S2", username:"sup2", password:"supplier123", name:"Supplier 2", hubId:"HUB_SH" },
  ]
};


function initIfMissing(){
  if (!localStorage.getItem(LS.SHELTERS)) localStorage.setItem(LS.SHELTERS, JSON.stringify(DEMO.shelters));
  if (!localStorage.getItem(LS.MANAGERS)) localStorage.setItem(LS.MANAGERS, JSON.stringify(DEMO.managers));
  if (!localStorage.getItem(LS.HUBS)) localStorage.setItem(LS.HUBS, JSON.stringify(DEMO.hubs));
  if (!localStorage.getItem(LS.SUPPLIERS)) localStorage.setItem(LS.SUPPLIERS, JSON.stringify(DEMO.suppliers));
  if (!localStorage.getItem(LS.AREA)) localStorage.setItem(LS.AREA, "madipakkam");
}
const getShelters = () => JSON.parse(localStorage.getItem(LS.SHELTERS)||"[]");
const setShelters = (a) => localStorage.setItem(LS.SHELTERS, JSON.stringify(a));
const getManagers = () => JSON.parse(localStorage.getItem(LS.MANAGERS)||"[]");
const getSuppliers = () => JSON.parse(localStorage.getItem(LS.SUPPLIERS)||"[]");
const getHubs = () => JSON.parse(localStorage.getItem(LS.HUBS)||"[]");
const setHubs = (a) => localStorage.setItem(LS.HUBS, JSON.stringify(a));

function resetDemo(){
  localStorage.setItem(LS.SHELTERS, JSON.stringify(DEMO.shelters));
  localStorage.setItem(LS.MANAGERS, JSON.stringify(DEMO.managers));
  localStorage.setItem(LS.HUBS, JSON.stringify(DEMO.hubs));
  localStorage.setItem(LS.SUPPLIERS, JSON.stringify(DEMO.suppliers));
  alert("Demo data reset ✅");
  renderAll();
}


const getSession = () => JSON.parse(localStorage.getItem(LS.SESSION)||"null");
const setSession = (s) => localStorage.setItem(LS.SESSION, JSON.stringify(s));


function computeStatus(s){
  const total=s.totalCapacity;
  const available=Math.max(0,total-s.occupied);
  const buffer=Math.max(5, Math.ceil(total*0.2));
  if (!s.open) return {code:"RED", label:"Closed", available, buffer};
  if (available<=0) return {code:"RED", label:"Full", available, buffer};
  if (available<=buffer) return {code:"YELLOW", label:"Limited", available, buffer};
  return {code:"GREEN", label:"Available", available, buffer};
}
function statusTagHTML(st){
  if (st.code==="GREEN") return `<span class="statusTag tagG"><span class="dot g"></span>${st.label}</span>`;
  if (st.code==="YELLOW") return `<span class="statusTag tagY"><span class="dot y"></span>${st.label}</span>`;
  return `<span class="statusTag tagR"><span class="dot r"></span>${st.label}</span>`;
}
const hubTagHTML = () => `<span class="statusTag tagB"><span class="dot b"></span>Hub</span>`;
function markerColor(code){ return code==="GREEN" ? "#16a34a" : (code==="YELLOW" ? "#f59e0b" : "#ef4444"); }


function distanceKm(aLat,aLng,bLat,bLng){
  const R=6371;
  const dLat=(bLat-aLat)*Math.PI/180;
  const dLng=(bLng-aLng)*Math.PI/180;
  const sa=Math.sin(dLat/2)**2 + Math.cos(aLat*Math.PI/180)*Math.cos(bLat*Math.PI/180)*Math.sin(dLng/2)**2;
  return 2*R*Math.atan2(Math.sqrt(sa),Math.sqrt(1-sa));
}


let LIVE_MESSAGES=[], LIVE_SOS=[], LIVE_ORDERS=[], LIVE_SHIPMENTS=[];
let unsubMsg=null, unsubSOS=null, unsubOrders=null, unsubShip=null;

function startLive(){
  stopLive();
  unsubMsg = FS.onSnapshot(FS.query(FS.collection(db,"messages"), FS.orderBy("createdAt","desc")), snap=>{
    LIVE_MESSAGES = snap.docs.map(d=>({docId:d.id,...d.data()})); renderAll();
  });
  unsubSOS = FS.onSnapshot(FS.query(FS.collection(db,"sos"), FS.orderBy("createdAt","desc")), snap=>{
    LIVE_SOS = snap.docs.map(d=>({docId:d.id,...d.data()})); renderAll();
  });
  unsubOrders = FS.onSnapshot(FS.query(FS.collection(db,"orders"), FS.orderBy("createdAt","desc")), snap=>{
    LIVE_ORDERS = snap.docs.map(d=>({docId:d.id,...d.data()})); renderAll();
  });
  unsubShip = FS.onSnapshot(FS.query(FS.collection(db,"shipments"), FS.orderBy("createdAt","desc")), snap=>{
    LIVE_SHIPMENTS = snap.docs.map(d=>({docId:d.id,...d.data()})); renderAll();
  });
}
function stopLive(){
  unsubMsg?.(); unsubMsg=null;
  unsubSOS?.(); unsubSOS=null;
  unsubOrders?.(); unsubOrders=null;
  unsubShip?.(); unsubShip=null;
}


function updateNetworkPill(){
  const pill=document.getElementById("netPill");
  const online=navigator.onLine;
  pill.textContent = online ? "Online: Live updates" : "Offline: Last-known data";
  pill.style.borderColor = online ? "rgba(34,197,94,0.35)" : "rgba(245,158,11,0.35)";
}
window.addEventListener("online", updateNetworkPill);
window.addEventListener("offline", updateNetworkPill);


function fillAreaSelects(){
  const loginSel=document.getElementById("loginArea");
  const topSel=document.getElementById("areaSelectTop");
  const cur=getAreaId();
  const opts=AREAS.map(a=>`<option value="${a.id}" ${a.id===cur?"selected":""}>${a.name}</option>`).join("");
  loginSel.innerHTML=opts;
  topSel.innerHTML=opts;
  topSel.value=cur;
}

function onRoleChange(){
  const role=document.getElementById("loginRole").value;
  const passBox=document.getElementById("boxLoginPass");
  const label=document.getElementById("loginLabelUser");
  const user=document.getElementById("loginUser");

  if (role==="user"){
    passBox.classList.add("hidden");
    label.textContent="Your Name";
    user.placeholder="Lokesh";
  } else {
    passBox.classList.remove("hidden");
    label.textContent="Username";
    user.placeholder="admin / mgr1 / sup1";
  }
}

function handleLogin(){
  const role=document.getElementById("loginRole").value;
  const user=(document.getElementById("loginUser").value||"").trim();
  const pass=(document.getElementById("loginPass").value||"").trim();
  const area=document.getElementById("loginArea").value;

  if (!user) return alert("Enter name / username");
  setAreaId(area);

  if (role==="user"){
    setSession({role:"user", username:user});
    return showScreen("user");
  }
  if (!pass) return alert("Enter password");

  if (role==="admin"){
    if (user==="admin" && pass==="admin123"){
      setSession({role:"admin", username:user});
      return showScreen("admin");
    }
    return alert("Invalid admin credentials");
  }

  if (role==="manager"){
    const mgr=getManagers().find(m=>m.username===user && m.password===pass);
    if (!mgr) return alert("Invalid manager credentials");
    setSession({role:"manager", username:user, managerId:mgr.id});
    localStorage.setItem(LS.MGR_SHELTER, mgr.shelterId);
    return showScreen("manager");
  }

  if (role==="supplier"){
    const sup=getSuppliers().find(s=>s.username===user && s.password===pass);
    if (!sup) return alert("Invalid supplier credentials");
    setSession({role:"supplier", username:user, supplierId:sup.id});
    localStorage.setItem(LS.SUP_HUB, sup.hubId);
    return showScreen("supplier");
  }
}

function logout(){
  stopLive();
  localStorage.removeItem(LS.SESSION);
  document.getElementById("fabSOS").classList.remove("show");
  showScreen("login");
}

let userMap, adminMap, managerMap, supplierMap;
let userMarker=null;
let selectedShelterId=null;

function initUserMap(){
  if (userMap) return;
  const a=areaById(getAreaId());
  userMap=L.map("map").setView([a.lat,a.lng],a.zoom);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19, attribution:"©️ OpenStreetMap contributors"}).addTo(userMap);
  userMarker=L.marker([a.lat,a.lng]).addTo(userMap).bindPopup(`Selected area: ${a.name}`).openPopup();
  renderUserSheltersOnMap();
}
function initAdminMap(){
  if (adminMap) return;
  adminMap=L.map("mapAdmin").setView([13.0827,80.2707],11);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19, attribution:"©️ OpenStreetMap contributors"}).addTo(adminMap);
  renderAdminMap();
}
function initManagerMap(){
  if (managerMap) return;
  managerMap=L.map("mapManager").setView([13.0827,80.2707],11);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19, attribution:"©️ OpenStreetMap contributors"}).addTo(managerMap);
}
function initSupplierMap(){
  if (supplierMap) return;
  supplierMap=L.map("mapSupplier").setView([13.0827,80.2707],11);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19, attribution:"©️ OpenStreetMap contributors"}).addTo(supplierMap);
}

function useGPS(){
  if (!navigator.geolocation) return alert("GPS not supported");
  navigator.geolocation.getCurrentPosition(
    pos=>{
      const {latitude:lat, longitude:lng}=pos.coords;
      if (!userMap) initUserMap();
      userMap.setView([lat,lng],14);
      if (!userMarker) userMarker=L.marker([lat,lng]).addTo(userMap);
      userMarker.setLatLng([lat,lng]).bindPopup("You are here (GPS)").openPopup();
      renderUserSheltersOnMap();
    },
    ()=>alert("GPS permission blocked."),
    { enableHighAccuracy:true, timeout:8000 }
  );
}

function renderUserSheltersOnMap(){
  if (!userMap) return;
  userMap.eachLayer(l=>{ if (l instanceof L.CircleMarker) userMap.removeLayer(l); });

  const shelters=getShelters().filter(s=>s.areaId===getAreaId());
  shelters.forEach(s=>{
    const st=computeStatus(s);
    const col=markerColor(st.code);
    const cm=L.circleMarker([s.lat,s.lng],{radius:10,color:col,fillColor:col,fillOpacity:0.9}).addTo(userMap);
    cm.on("click", ()=>{ selectedShelterId=s.id; renderShelterDetails(); });
    cm.bindPopup(`<b>${escapeHTML(s.name)}</b><br/>${st.label} | Avail: ${st.available}/${s.totalCapacity}<br/><small>${fmtTime(s.lastUpdated)}</small>`);
  });

  renderRecommendation();
}

function renderAdminMap(){
  if (!adminMap) return;
  adminMap.eachLayer(l=>{ if (l instanceof L.CircleMarker || l instanceof L.Marker) adminMap.removeLayer(l); });

  getShelters().forEach(s=>{
    const st=computeStatus(s);
    const col=markerColor(st.code);
    L.circleMarker([s.lat,s.lng],{radius:10,color:col,fillColor:col,fillOpacity:0.9}).addTo(adminMap)
      .bindPopup(`<b>${escapeHTML(s.name)}</b><br/>${st.label} | Avail: ${st.available}/${s.totalCapacity}<br/><small>${fmtTime(s.lastUpdated)}</small>`);
  });

  getHubs().forEach(h=>{
    L.marker([h.lat,h.lng]).addTo(adminMap)
      .bindPopup(`${hubTagHTML()}<br/><b>${escapeHTML(h.name)}</b><br/><small>${escapeHTML(areaById(h.areaId).name)}</small>`);
  });
}

function renderRecommendation(){
  const box=document.getElementById("recommendedBox");
  if (!box) return;

  const shelters=getShelters().filter(s=>s.areaId===getAreaId());
  if (shelters.length===0){ box.innerHTML="<b>No shelters in this area.</b>"; return; }

  const userLL = userMarker ? userMarker.getLatLng() : {lat:areaById(getAreaId()).lat, lng:areaById(getAreaId()).lng};

  const best = shelters
    .map(s=>{
      const st=computeStatus(s);
      const d=distanceKm(userLL.lat,userLL.lng,s.lat,s.lng);
      const score = (st.code==="GREEN"?100:st.code==="YELLOW"?70:20) - d*10;
      return {s,st,d,score};
    })
    .sort((a,b)=>b.score-a.score)[0];

  box.innerHTML = `
    <div class="itemHead">
      <div><b>${escapeHTML(best.s.name)}</b><br/>${statusTagHTML(best.st)}</div>
      <div class="muted mono">${best.d.toFixed(2)} km</div>
    </div>
    <div class="muted" style="margin-top:8px">
      Food: ${escapeHTML(best.s.food)} | Water: ${escapeHTML(best.s.water)} | Medical: ${escapeHTML(best.s.medical)}<br/>
      <small>Updated: ${fmtTime(best.s.lastUpdated)}</small>
    </div>`;
}

function renderShelterDetails(){
  const box=document.getElementById("shelterDetails");
  if (!box) return;
  if (!selectedShelterId){ box.innerHTML="Click a shelter marker to view details."; return; }
  const s=getShelters().find(x=>x.id===selectedShelterId);
  if (!s) return;
  const st=computeStatus(s);
  const imgHtml = s.image ? `<img src="${s.image}" alt="Shelter" style="width:100%; height:200px; object-fit:cover; border-radius:6px; margin-bottom:12px;">` : "";
  box.innerHTML = `
    ${imgHtml}
    <div class="itemHead">
      <div><b>${escapeHTML(s.name)}</b><br/>${statusTagHTML(st)}</div>
      <div class="muted mono">ID:${s.id}</div>
    </div>
    <div style="margin-top:8px; font-size:13px">
      Occupied: <b>${s.occupied}</b> / ${s.totalCapacity}<br/>
      Food: <b>${escapeHTML(s.food)}</b> | Water: <b>${escapeHTML(s.water)}</b> | Medical: <b>${escapeHTML(s.medical)}</b><br/>
      <small class="muted">Updated: ${fmtTime(s.lastUpdated)}</small>
    </div>`;
}

function openMsgModal(){ document.getElementById("modalMsg").classList.remove("hidden"); }
function closeMsgModal(){ document.getElementById("modalMsg").classList.add("hidden"); document.getElementById("msgText").value=""; }
function openSOSModal(){ document.getElementById("modalSOS").classList.remove("hidden"); }
function closeSOSModal(){ document.getElementById("modalSOS").classList.add("hidden"); document.getElementById("sosMsg").value=""; }

async function sendMessage(){
  const sess=getSession();
  const text=(document.getElementById("msgText").value||"").trim();
  if (!text) return alert("Enter message");
  await FS.addDoc(FS.collection(db,"messages"),{
    fromUser:sess.username,
    text,
    shelterId:selectedShelterId||null,
    time:nowISO(),
    replyText:null,
    replyTime:null,
    createdAt:FS.serverTimestamp()
  });
  closeMsgModal();
  alert("Message sent ✅");
}

async function sendSOS(){
  const sess=getSession();
  const reason=document.getElementById("sosReason").value;
  const message=(document.getElementById("sosMsg").value||"").trim();
  const ll = userMarker ? userMarker.getLatLng() : {lat:areaById(getAreaId()).lat, lng:areaById(getAreaId()).lng};

  await FS.addDoc(FS.collection(db,"sos"),{
    fromUser:sess.username,
    reason,message,
    lat:ll.lat,lng:ll.lng,
    status:"Sent",
    time:nowISO(),
    createdAt:FS.serverTimestamp()
  });
  closeSOSModal();
  alert("SOS sent ✅");
}


function mgrSelectedShelter(){
  const id=localStorage.getItem(LS.MGR_SHELTER);
  return getShelters().find(s=>s.id===id) || getShelters()[0] || null;
}

function mgrFillShelterSelect(){
  const sel=document.getElementById("mgrShelterSelect");
  const shelters=getShelters();
  sel.innerHTML=shelters.map(s=>`<option value="${s.id}">${escapeHTML(s.name)}</option>`).join("");
  const current=localStorage.getItem(LS.MGR_SHELTER);
  if (current && shelters.some(s=>s.id===current)) sel.value=current;
  else {
    const sess=getSession();
    const mgr=getManagers().find(m=>m.id===sess.managerId);
    const fallback=mgr?.shelterId || shelters[0]?.id;
    sel.value=fallback;
    localStorage.setItem(LS.MGR_SHELTER,fallback);
  }
}

function mgrNearestHub(shelter){
  const hubs=getHubs();
  let best=null;
  for (const h of hubs){
    const d=distanceKm(shelter.lat,shelter.lng,h.lat,h.lng);
    if (!best || d<best.d) best={h,d};
  }
  return best;
}

function mgrRender(){
  mgrFillShelterSelect();
  const sh=mgrSelectedShelter();
  if (!sh) return;

  document.getElementById("mgrShelterName").textContent=sh.name;
  const st=computeStatus(sh);
  document.getElementById("mgrShelterMeta").innerHTML =
    `${statusTagHTML(st)} <span class="muted">Avail: ${st.available}/${sh.totalCapacity} | Updated: ${fmtTime(sh.lastUpdated)}</span>`;

  document.getElementById("mgrOccupied").value=sh.occupied;
  document.getElementById("mgrOpen").value=String(sh.open);
  document.getElementById("mgrFood").value=sh.food;
  document.getElementById("mgrWater").value=sh.water;
  document.getElementById("mgrMedical").value=sh.medical;

  initManagerMap();
  managerMap.setView([sh.lat,sh.lng],14);
  managerMap.eachLayer(l=>{ if (l instanceof L.CircleMarker || l instanceof L.Marker) managerMap.removeLayer(l); });
  const col=markerColor(st.code);
  L.circleMarker([sh.lat,sh.lng],{radius:12,color:col,fillColor:col,fillOpacity:0.95}).addTo(managerMap)
    .bindPopup(`<b>${escapeHTML(sh.name)}</b><br/>${st.label}`).openPopup();

  const nearest=mgrNearestHub(sh);
  if (nearest){
    L.marker([nearest.h.lat, nearest.h.lng]).addTo(managerMap)
      .bindPopup(`${hubTagHTML()}<br/><b>${escapeHTML(nearest.h.name)}</b><br/><small>${nearest.d.toFixed(2)} km</small>`);
    document.getElementById("mgrNearestHubText").textContent = `Nearest Hub: ${nearest.h.name} (${nearest.d.toFixed(2)} km)`;
  }

  mgrRenderInventory(sh);
  mgrFillHubSelect(nearest?.h?.id);
  mgrRenderOrderForm();
  mgrRenderMyOrders();
}

function mgrRenderInventory(sh){
  const box=document.getElementById("mgrInventoryBox");
  const occ=Math.max(1, Number(sh.occupied)||1);

  box.innerHTML = ITEMS.map(it=>{
    const qty = Number(sh.inventory?.[it.id] ?? 0);
    const daily = it.perPersonPerDay * occ;
    const daysCover = daily>0 ? (qty / daily) : 999;
    const low = daysCover <= it.reorderDays;

    return `
      <div class="item">
        <div class="itemHead">
          <div>
            <b>${escapeHTML(it.name)}</b>
            <div class="muted"><small>Unit: ${it.unit} • Daily use ≈ ${(daily).toFixed(2)} ${it.unit}/day</small></div>
          </div>
          <div>
            <span class="statusTag ${low?"tagY":"tagG"}">
              ${low?"Low":"OK"} • ${daysCover.toFixed(1)} days
            </span>
          </div>
        </div>

        <div class="grid two" style="margin-top:10px">
          <div>
            <label>Quantity (${it.unit})</label>
            <input type="number" min="0" step="1" id="inv_${it.id}" value="${qty}">
          </div>
          <div>
            <label>Required to keep (${it.reorderDays} days)</label>
            <input type="text" disabled value="${Math.ceil(daily * it.reorderDays)} ${it.unit}">
          </div>
        </div>
        ${it.medical ? `<div class="muted" style="margin-top:6px"><small>✅ Medical essential (must be available)</small></div>` : ""}
      </div>
    `;
  }).join("");
}

function mgrSaveShelter(){
  const shelters=getShelters();
  const sh=mgrSelectedShelter();
  const idx=shelters.findIndex(s=>s.id===sh.id);
  if (idx<0) return;

  const occ=Number(document.getElementById("mgrOccupied").value||0);
  if (occ<0) return alert("Occupied must be >= 0");
  if (occ>sh.totalCapacity) return alert("Occupied cannot exceed capacity");

  shelters[idx].occupied=occ;
  shelters[idx].open=document.getElementById("mgrOpen").value==="true";
  shelters[idx].food=document.getElementById("mgrFood").value;
  shelters[idx].water=document.getElementById("mgrWater").value;
  shelters[idx].medical=document.getElementById("mgrMedical").value;

  shelters[idx].inventory = shelters[idx].inventory || {};
  for (const it of ITEMS){
    shelters[idx].inventory[it.id] = Number(document.getElementById(`inv_${it.id}`).value||0);
  }

  shelters[idx].lastUpdated=nowISO();
  setShelters(shelters);
  mgrRender();
  alert("Saved ✅");
}

function mgrFillHubSelect(preferHubId){
  const sel=document.getElementById("mgrHubSelect");
  const hubs=getHubs();
  sel.innerHTML=hubs.map(h=>`<option value="${h.id}">${escapeHTML(h.name)}</option>`).join("");
  if (preferHubId && hubs.some(h=>h.id===preferHubId)) sel.value=preferHubId;
}

function mgrRenderOrderForm(){
  const box=document.getElementById("mgrOrderForm");
  box.innerHTML = ITEMS.map(it=>{
    return `
      <div class="item">
        <div class="itemHead">
          <div><b>${escapeHTML(it.name)}</b><div class="muted"><small>Unit: ${it.unit}</small></div></div>
          <div class="mono">ID: ${it.id}</div>
        </div>
        <label style="margin-top:10px">Request Quantity (${it.unit})</label>
        <input type="number" min="0" step="1" id="req_${it.id}" value="0">
      </div>
    `;
  }).join("");
}

function mgrAutoFillOrder(){
  const sh=mgrSelectedShelter();
  const occ=Math.max(1, Number(sh.occupied)||1);

  for (const it of ITEMS){
    const qty = Number(sh.inventory?.[it.id] ?? 0);
    const daily = it.perPersonPerDay * occ;
    const need = Math.ceil(daily * it.reorderDays);
    const shortage = Math.max(0, need - qty);
    document.getElementById(`req_${it.id}`).value = shortage;
  }
}

async function mgrPlaceOrder(){
  const sh=mgrSelectedShelter();
  const hubId=document.getElementById("mgrHubSelect").value;
  const neededBy=document.getElementById("mgrNeededBy").value;

  const items={};
  let total=0;
  for (const it of ITEMS){
    const q=Number(document.getElementById(`req_${it.id}`).value||0);
    if (q>0){ items[it.id]=q; total+=q; }
  }
  if (total<=0) return alert("Add at least one requested item quantity.");

  await FS.addDoc(FS.collection(db,"orders"),{
    status:"Placed",
    hubId,
    shelterId: sh.id,
    shelterName: sh.name,
    areaId: sh.areaId,
    neededBy,
    items,
    time: nowISO(),
    createdAt: FS.serverTimestamp()
  });

  alert("Order placed ✅");
}


function supSelectedHub(){
  const id=localStorage.getItem(LS.SUP_HUB);
  return getHubs().find(h=>h.id===id) || getHubs()[0] || null;
}

function supFillHubSelect(){
  const sel=document.getElementById("supHubSelect");
  const hubs=getHubs();
  sel.innerHTML=hubs.map(h=>`<option value="${h.id}">${escapeHTML(h.name)}</option>`).join("");
  const cur=localStorage.getItem(LS.SUP_HUB);
  if (cur && hubs.some(h=>h.id===cur)) sel.value=cur;
  else { sel.value=hubs[0]?.id||""; localStorage.setItem(LS.SUP_HUB, sel.value); }
}

function supRender(){
  supFillHubSelect();
  const hub=supSelectedHub();
  if (!hub) return;

  document.getElementById("supHubName").textContent=hub.name;
  document.getElementById("supHubMeta").innerHTML=`${hubTagHTML()} <span class="muted">Area: ${escapeHTML(areaById(hub.areaId).name)}</span>`;

  initSupplierMap();
  supplierMap.setView([hub.lat,hub.lng],13);
  supplierMap.eachLayer(l=>{ if (l instanceof L.CircleMarker || l instanceof L.Marker) supplierMap.removeLayer(l); });
  L.marker([hub.lat,hub.lng]).addTo(supplierMap).bindPopup(`${hubTagHTML()}<br/><b>${escapeHTML(hub.name)}</b>`).openPopup();

  
  getShelters().forEach(s=>{
    const st=computeStatus(s);
    const col=markerColor(st.code);
    L.circleMarker([s.lat,s.lng],{radius:8,color:col,fillColor:col,fillOpacity:0.85}).addTo(supplierMap)
      .bindPopup(`<b>${escapeHTML(s.name)}</b><br/>${st.label}<br/><small>${fmtTime(s.lastUpdated)}</small>`);
  });

  supRenderStock(hub);
  supRenderOrders();
  supRenderShipments();
}

function supRenderStock(hub){
  const box=document.getElementById("supStockList");
  box.innerHTML = ITEMS.map(it=>{
    const qty=Number(hub.stock?.[it.id] ?? 0);
    return `
      <div class="item">
        <div class="itemHead">
          <div><b>${escapeHTML(it.name)}</b><div class="muted"><small>Unit: ${it.unit}</small></div></div>
          <div class="mono">${qty} ${it.unit}</div>
        </div>
      </div>`;
  }).join("");
}

function supRenderOrders(){
  const box=document.getElementById("supOrdersList");
  const hubId=localStorage.getItem(LS.SUP_HUB);

  const orders = LIVE_ORDERS.filter(o=>o.hubId===hubId && (o.status==="Placed" || o.status==="Acknowledged" || o.status==="Allocated"));
  if (orders.length===0){ box.innerHTML=`<div class="muted">No incoming orders.</div>`; return; }

  box.innerHTML = orders.map(o=>{
    const itemsList = Object.entries(o.items||{}).map(([k,v])=>{
      const it=ITEMS.find(x=>x.id===k);
      return `<div class="muted"><small>${escapeHTML(it?.name||k)}: <b>${v}</b> ${it?.unit||""}</small></div>`;
    }).join("");

    return `
      <div class="item">
        <div class="itemHead">
          <div>
            <b>${escapeHTML(o.shelterName||o.shelterId)}</b>
            <div class="muted"><small>${escapeHTML(o.time||"")}</small></div>
          </div>
          <div class="statusTag ${o.status==="Placed"?"tagY":"tagG"}">${escapeHTML(o.status)}</div>
        </div>

        <div style="margin-top:8px">${itemsList}</div>

        <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end; margin-top:10px">
          ${o.status==="Placed" ? `<button class="btn ghost small" data-ack="${o.docId}">Acknowledge</button>` : ""}
          <button class="btn primary small" data-ship="${o.docId}">Create Shipment</button>
        </div>
      </div>`;
  }).join("");

  
  box.querySelectorAll("[data-ack]").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const id=btn.getAttribute("data-ack");
      await FS.updateDoc(FS.doc(db,"orders",id), { status:"Acknowledged" });
    });
  });
  box.querySelectorAll("[data-ship]").forEach(btn=>{
    btn.addEventListener("click", async ()=>{
      const id=btn.getAttribute("data-ship");
      await supCreateShipmentFromOrder(id);
    });
  });
}


async function supRunFairAllocation(){
  const hubId=localStorage.getItem(LS.SUP_HUB);
  const hub=getHubs().find(h=>h.id===hubId);
  if (!hub) return;

  const openOrders = LIVE_ORDERS.filter(o=>o.hubId===hubId && (o.status==="Placed" || o.status==="Acknowledged"));
  if (openOrders.length===0) return alert("No open orders to allocate.");

  const N=openOrders.length;
  const allocationsByOrder = {}; // {orderId: {itemId: qty}}
  for (const o of openOrders) allocationsByOrder[o.docId] = {};

  for (const it of ITEMS){
    let stock = Number(hub.stock?.[it.id] ?? 0);
    if (stock<=0) continue;

    // requests list
    const reqs = openOrders.map(o=>({ id:o.docId, req:Number(o.items?.[it.id] ?? 0) })).filter(x=>x.req>0);
    if (reqs.length===0) continue;

    const share = Math.floor(stock / reqs.length);
    let remaining = stock;

    // first pass: share
    for (const r of reqs){
      const give = Math.min(r.req, share);
      allocationsByOrder[r.id][it.id] = (allocationsByOrder[r.id][it.id]||0) + give;
      remaining -= give;
      r.req -= give;
    }

    // second pass: one-by-one
    while (remaining>0){
      const needy = reqs.filter(r=>r.req>0);
      if (needy.length===0) break;
      for (const r of needy){
        if (remaining<=0) break;
        allocationsByOrder[r.id][it.id] = (allocationsByOrder[r.id][it.id]||0) + 1;
        r.req -= 1;
        remaining -= 1;
      }
    }

    
    const used = stock - remaining;
    hub.stock[it.id] = stock - used;
  }

  // persist hub stock
  const hubs=getHubs();
  const idx=hubs.findIndex(h=>h.id===hubId);
  hubs[idx]=hub;
  setHubs(hubs);

  // update orders with allocation
  for (const o of openOrders){
    const alloc = allocationsByOrder[o.docId];
    const hasAlloc = Object.values(alloc).some(v=>v>0);
    if (hasAlloc){
      await FS.updateDoc(FS.doc(db,"orders",o.docId), {
        status:"Allocated",
        allocatedItems: alloc,
        allocatedTime: nowISO()
      });
    }
  }

  alert("Fair allocation completed ✅");
}

/* Create shipment from allocated order */
async function supCreateShipmentFromOrder(orderDocId){
  const order = LIVE_ORDERS.find(o=>o.docId===orderDocId);
  if (!order) return alert("Order not found");
  if (!order.allocatedItems) return alert("Run allocation first (Allocated items not found).");

  await FS.addDoc(FS.collection(db,"shipments"),{
    hubId: order.hubId,
    orderId: orderDocId,
    shelterId: order.shelterId,
    shelterName: order.shelterName,
    status: "Dispatched",
    transportMode: "Truck (primary)",
    fallbackPlan: "If roads blocked: small vehicle / boat / drone drop / hand-carry relay",
    items: order.allocatedItems,
    time: nowISO(),
    createdAt: FS.serverTimestamp()
  });

  await FS.updateDoc(FS.doc(db,"orders",orderDocId), { status:"Dispatched" });
  alert("Shipment created ✅");
}

function supRenderShipments(){
  const box=document.getElementById("supShipmentsList");
  const hubId=localStorage.getItem(LS.SUP_HUB);
  const ships = LIVE_SHIPMENTS.filter(s=>s.hubId===hubId);
  if (ships.length===0){ box.innerHTML=`<div class="muted">No shipments yet.</div>`; return; }

  box.innerHTML = ships.map(s=>{
    const itemsList = Object.entries(s.items||{}).map(([k,v])=>{
      const it=ITEMS.find(x=>x.id===k);
      return `<div class="muted"><small>${escapeHTML(it?.name||k)}: <b>${v}</b> ${it?.unit||""}</small></div>`;
    }).join("");

    return `
      <div class="item">
        <div class="itemHead">
          <div><b>${escapeHTML(s.shelterName||s.shelterId)}</b><div class="muted"><small>${escapeHTML(s.time||"")}</small></div></div>
          <div class="statusTag tagG">${escapeHTML(s.status||"")}</div>
        </div>
        <div style="margin-top:8px">${itemsList}</div>
        <div class="muted" style="margin-top:8px"><small>Transport: ${escapeHTML(s.transportMode||"")}</small></div>
        <div class="muted"><small>Fallback: ${escapeHTML(s.fallbackPlan||"")}</small></div>
      </div>
    `;
  }).join("");
}

/* -------------------- Admin rendering -------------------- */
function adminRender(){
  document.getElementById("adminTotalShelters").textContent = String(getShelters().length);
  document.getElementById("adminOpenSOS").textContent = String(LIVE_SOS.filter(x=>x.status!=="Resolved").length);
  document.getElementById("adminOpenOrders").textContent = String(LIVE_ORDERS.filter(x=>x.status==="Placed"||x.status==="Acknowledged").length);
  document.getElementById("adminActiveShipments").textContent = String(LIVE_SHIPMENTS.filter(x=>x.status!=="Delivered").length);

  // Shelters list
  const shBox=document.getElementById("adminSheltersList");
  shBox.innerHTML = getShelters().map(s=>{
    const st=computeStatus(s);
    const imgHtml = s.image ? `<img src="${s.image}" alt="Shelter" style="width:100%; height:160px; object-fit:cover; border-radius:6px; margin-bottom:10px;">` : "";
    return `
      <div class="card">
        ${imgHtml}
        <div class="card-header">
          <div><b>${escapeHTML(s.name)}</b></div>
          <div>${statusTagHTML(st)}</div>
        </div>
        <div class="muted" style="font-size:12px">
          Capacity: <b>${s.occupied}/${s.totalCapacity}</b> • Food: <b>${escapeHTML(s.food)}</b> • Water: <b>${escapeHTML(s.water)}</b> • Medical: <b>${escapeHTML(s.medical)}</b>
        </div>
        <div class="muted" style="font-size:11px; margin-top:6px"><small>Updated: ${fmtTime(s.lastUpdated)}</small></div>
      </div>`;
  }).join("");

  // Hubs list
  const hubBox=document.getElementById("adminHubsList");
  hubBox.innerHTML = getHubs().map(h=>{
    return `
      <div class="item">
        <div class="itemHead">
          <div><b>${escapeHTML(h.name)}</b><div class="muted"><small>${escapeHTML(areaById(h.areaId).name)}</small></div></div>
          <div>${hubTagHTML()}</div>
        </div>
        <div class="muted" style="margin-top:8px"><small>Stock sample: Water ${h.stock.water_L ?? 0} L • Rice ${h.stock.rice_kg ?? 0} kg • ORS ${h.stock.ors_pk ?? 0} pk</small></div>
      </div>`;
  }).join("");

  // Orders list
  const ordBox=document.getElementById("adminOrdersList");
  ordBox.innerHTML = LIVE_ORDERS.slice(0,30).map(o=>{
    return `
      <div class="item">
        <div class="itemHead">
          <div><b>${escapeHTML(o.shelterName||o.shelterId)}</b><div class="muted"><small>${escapeHTML(o.time||"")}</small></div></div>
          <div class="statusTag tagY">${escapeHTML(o.status||"")}</div>
        </div>
        <div class="muted" style="margin-top:6px"><small>Hub: ${escapeHTML(o.hubId||"")}</small></div>
      </div>`;
  }).join("");

  // Messages
  const msgBox=document.getElementById("adminMessagesList");
  msgBox.innerHTML = LIVE_MESSAGES.slice(0,30).map(m=>`
    <div class="item">
      <div class="itemHead">
        <div><b>${escapeHTML(m.fromUser||"")}</b><div class="muted"><small>${escapeHTML(m.time||"")}</small></div></div>
        <div class="muted">${m.shelterId?`Shelter: ${escapeHTML(m.shelterId)}`:""}</div>
      </div>
      <div style="margin-top:6px">${escapeHTML(m.text||"")}</div>
    </div>
  `).join("") || `<div class="muted">No messages.</div>`;

  // SOS
  const sosBox=document.getElementById("adminSOSList");
  sosBox.innerHTML = LIVE_SOS.slice(0,30).map(s=>`
    <div class="item">
      <div class="itemHead">
        <div><b>${escapeHTML(s.fromUser||"")}</b> – <span class="muted">${escapeHTML(s.reason||"")}</span>
          <div class="muted"><small>${escapeHTML(s.time||"")}</small></div>
        </div>
        <div class="statusTag tagR">${escapeHTML(s.status||"Sent")}</div>
      </div>
      <div class="muted"><small>Location: ${Number(s.lat||0).toFixed(5)}, ${Number(s.lng||0).toFixed(5)}</small></div>
      <div style="margin-top:6px">${escapeHTML(s.message||"(no message)")}</div>
    </div>
  `).join("") || `<div class="muted">No SOS.</div>`;

  initAdminMap();
  renderAdminMap();
}

/* -------------------- User rendering -------------------- */
function userRender(){
  initUserMap();
  renderUserSheltersOnMap();
  renderShelterDetails();

  // thread
  const sess=getSession();
  const box=document.getElementById("userMsgThread");
  const all=LIVE_MESSAGES.filter(m=>m.fromUser===sess.username);
  box.innerHTML = all.map(m=>`
    <div class="item">
      <div class="muted"><small>${escapeHTML(m.time||"")}</small></div>
      <div><b>You:</b> ${escapeHTML(m.text||"")}</div>
      ${m.replyText ? `<div class="reply"><b>Admin:</b> ${escapeHTML(m.replyText)}<br/><span class="muted"><small>${escapeHTML(m.replyTime||"")}</small></span></div>`
        : `<div class="muted"><small>Waiting for admin reply…</small></div>`}
    </div>
  `).join("") || `<div class="muted">No messages yet.</div>`;
}

/* -------------------- Screen routing -------------------- */
function showScreen(which){
  const topbar=document.getElementById("topbar");
  const fab=document.getElementById("fabSOS");

  const screens = {
    login: document.getElementById("screenLogin"),
    admin: document.getElementById("screenAdmin"),
    manager: document.getElementById("screenManager"),
    supplier: document.getElementById("screenSupplier"),
    user: document.getElementById("screenUser"),
  };
  Object.values(screens).forEach(s=>s.classList.add("hidden"));

  if (which==="login"){
    topbar.classList.add("hidden");
    fab.classList.remove("show");
    stopLive();
    screens.login.classList.remove("hidden");
    return;
  }

  topbar.classList.remove("hidden");
  updateNetworkPill();
  fillAreaSelects();

  const sess=getSession();
  document.getElementById("whoamiPill").textContent = `${sess.role.toUpperCase()} · ${sess.username}`;
  document.getElementById("btnGPS").classList.toggle("hidden", sess.role!=="user");

  if (sess.role==="user") fab.classList.add("show");
  else fab.classList.remove("show");

  startLive();
  screens[which].classList.remove("hidden");

  renderAll();
}

function renderAll(){
  const sess=getSession();
  if (!sess) return;
  if (sess.role==="admin") adminRender();
  if (sess.role==="manager") mgrRender();
  if (sess.role==="supplier") supRender();
  if (sess.role==="user") userRender();
}

/* -------------------- Bind UI -------------------- */
function bindUI(){
  document.getElementById("loginRole").addEventListener("change", onRoleChange);
  document.getElementById("btnLogin").addEventListener("click", handleLogin);
  document.getElementById("btnReset").addEventListener("click", resetDemo);

  document.getElementById("btnLogout").addEventListener("click", logout);

  document.getElementById("areaSelectTop").addEventListener("change", ()=>{
    setAreaId(document.getElementById("areaSelectTop").value);
    selectedShelterId=null;
    renderAll();
  });

  document.getElementById("btnGPS").addEventListener("click", useGPS);

  document.getElementById("btnMsgAdmin").addEventListener("click", openMsgModal);
  document.getElementById("btnMsgCancel").addEventListener("click", closeMsgModal);
  document.getElementById("btnMsgSend").addEventListener("click", sendMessage);

  document.getElementById("btnSOS").addEventListener("click", openSOSModal);
  document.getElementById("btnSOS2").addEventListener("click", openSOSModal);
  document.getElementById("btnSOSCancel").addEventListener("click", closeSOSModal);
  document.getElementById("btnSOSSend").addEventListener("click", sendSOS);

  document.getElementById("mgrShelterSelect").addEventListener("change", ()=>{
    localStorage.setItem(LS.MGR_SHELTER, document.getElementById("mgrShelterSelect").value);
    mgrRender();
  });
  document.getElementById("btnMgrSave").addEventListener("click", mgrSaveShelter);
  document.getElementById("btnMgrRefresh").addEventListener("click", mgrRender);
  document.getElementById("btnMgrAutoFill").addEventListener("click", mgrAutoFillOrder);
  document.getElementById("btnMgrPlaceOrder").addEventListener("click", mgrPlaceOrder);

  document.getElementById("supHubSelect").addEventListener("change", ()=>{
    localStorage.setItem(LS.SUP_HUB, document.getElementById("supHubSelect").value);
    supRender();
  });
  document.getElementById("btnSupAllocate").addEventListener("click", supRunFairAllocation);
  document.getElementById("btnSupRefresh").addEventListener("click", supRender);
}

/* -------------------- Boot -------------------- */
initIfMissing();
bindUI();
fillAreaSelects();
updateNetworkPill();
onRoleChange();

const sess=getSession();
if (!sess) showScreen("login");
else showScreen(sess.role);
