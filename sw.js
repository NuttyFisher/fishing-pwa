<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="theme-color" content="#0f172a">
<meta name="apple-mobile-web-app-capable" content="yes">
<title>Дневник Рыбака</title>
<link rel="manifest" href="manifest.json">
<style>
:root{--bg:#0f172a;--card:#1e293b;--cl:#334155;--txt:#f8fafc;--mut:#94a3b8;--acc:#38bdf8;--accd:#0284c7;--ok:#22c55e;--warn:#eab308;--err:#ef4444;--r:14px}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;padding:0 0 85px;background:var(--bg);color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:16px;line-height:1.4}
header{background:#0b1120;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--cl);position:sticky;top:0;z-index:100}
header h1{margin:0;font-size:19px}
.badge{font-size:12px;padding:4px 10px;border-radius:20px;font-weight:600;background:rgba(34,197,94,.2);color:var(--ok)}
.badge.off{background:rgba(234,179,8,.2);color:var(--warn)}
.box{padding:16px;max-width:600px;margin:0 auto}
.scr{display:none}.scr.act{display:block}
.promo-card{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#1e293b,#0f172a);border:1px solid rgba(56,189,248,.35);border-radius:var(--r);padding:12px 14px;margin-bottom:14px}
.promo-img{width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:center 20%;border:2px solid var(--acc);flex-shrink:0;background:var(--cl)}
.promo-info{flex:1;min-width:0}
.promo-sub{font-size:11px;color:var(--mut);text-transform:uppercase;letter-spacing:.4px;font-weight:600}
.promo-title{font-size:15px;font-weight:700;color:#fff;margin:2px 0 6px;line-height:1.25}
.promo-link{display:inline-flex;align-items:center;gap:5px;background:rgba(56,189,248,.18);color:var(--acc);padding:5px 10px;border-radius:8px;font-size:13px;font-weight:700;text-decoration:none}
.btn{width:100%;padding:15px;border:none;border-radius:var(--r);font-size:16px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px}
.btn:active{transform:scale(.98)}.btn:disabled{opacity:.5}
.bp{background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff}
.bb{padding:20px 16px;font-size:18px;margin-bottom:14px}
.bs{background:linear-gradient(135deg,#16a34a,#15803d);color:#fff}
.bw{background:rgba(234,179,8,.2);color:var(--warn);border:1px solid var(--warn);margin-bottom:14px}
.bsec{background:var(--cl);color:var(--txt);font-size:15px;padding:12px}
.bd{background:rgba(239,68,68,.15);color:var(--err);font-size:14px;padding:11px}
.bsm{padding:8px 12px;font-size:13px;border-radius:10px;width:auto}
.card{background:var(--card);border-radius:var(--r);padding:16px;margin-bottom:14px;border:1px solid rgba(255,255,255,.07)}
.ch{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;gap:8px}
.st{font-size:18px;font-weight:700}.ds{font-size:13px;color:var(--mut);margin-top:2px}
.pill{font-size:11px;padding:4px 8px;border-radius:8px;font-weight:600;white-space:nowrap}
.pp{background:rgba(234,179,8,.2);color:var(--warn)}.pd{background:rgba(34,197,94,.2);color:var(--ok)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.tag{background:var(--cl);padding:4px 9px;border-radius:8px;font-size:12px;font-weight:600}
.tf{background:rgba(56,189,248,.2);color:var(--acc)}
.wb{background:rgba(15,23,42,.75);border-radius:10px;padding:12px;margin-bottom:14px;font-size:13px;border:1px solid rgba(56,189,248,.25)}
.dp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-bottom:8px;text-align:center}
.pi{background:rgba(30,41,59,.8);padding:6px 4px;border-radius:8px;font-size:12px}
.tb{border-top:1px solid rgba(255,255,255,.08);padding-top:8px;margin-top:8px;color:#cbd5e1}
.ci{background:rgba(15,23,42,.7);border-left:3px solid var(--acc);border-radius:10px;padding:12px;margin-bottom:10px;cursor:pointer}
.chead{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:6px}
.ctime{font-weight:700;color:var(--acc);font-size:15px}
.maplink{display:inline-flex;align-items:center;gap:4px;background:rgba(234,179,8,.15);color:#facc15;border:1px solid rgba(250,204,21,.35);padding:4px 8px;border-radius:8px;font-size:12px;font-weight:600;text-decoration:none}
label{display:block;font-size:13px;color:var(--mut);margin-bottom:6px;font-weight:600}
input,textarea,select{width:100%;background:var(--bg);border:1px solid var(--cl);color:var(--txt);padding:12px;border-radius:10px;font-size:16px;margin-bottom:14px;font-family:inherit}
.r2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.stars{display:flex;gap:8px;margin-bottom:14px}
.sbtn{flex:1;padding:10px 0;background:var(--bg);border:1px solid var(--cl);border-radius:10px;font-size:18px;color:var(--mut);cursor:pointer}
.sbtn.act{background:rgba(234,179,8,.2);border-color:var(--warn);color:var(--warn)}
.cg{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}
.chip{padding:10px 14px;background:var(--bg);border:1px solid var(--cl);border-radius:10px;font-size:15px;font-weight:600;cursor:pointer}
.chip.sel{background:var(--accd);border-color:var(--acc);color:#fff}
.sc{padding:6px 10px;font-size:12px}
.fwr{display:flex;align-items:center;justify-content:space-between;background:rgba(15,23,42,.6);padding:8px 12px;border-radius:10px;margin-bottom:8px;border:1px solid rgba(56,189,248,.3)}
.fwr span{font-weight:700;color:var(--acc);font-size:15px}
.fwr input{width:110px;margin-bottom:0;padding:8px 10px;text-align:right;font-size:15px}
.modal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:200;overflow-y:auto;padding:14px}
.modal.open{display:block}
.mc{background:var(--card);border-radius:var(--r);padding:18px;max-width:550px;margin:10px auto 50px}
.mh{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.cbtn{background:none;border:none;color:var(--mut);font-size:28px;cursor:pointer;padding:0 8px}
nav{position:fixed;bottom:0;left:0;right:0;background:#0b1120;border-top:1px solid var(--cl);display:flex;height:70px;z-index:100;padding-bottom:env(safe-area-inset-bottom)}
.ni{flex:1;background:none;border:none;color:var(--mut);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;font-weight:600;cursor:pointer}
.ni.act{color:var(--acc)}
.scard{background:rgba(15,23,42,.5);padding:12px;border-radius:10px;margin-bottom:10px}
.stitle{font-size:13px;color:var(--mut);margin-bottom:4px}
.sval{font-size:16px;font-weight:700}
.toast{position:fixed;top:68px;left:50%;transform:translateX(-50%);background:#0284c7;color:#fff;padding:10px 18px;border-radius:20px;font-size:14px;font-weight:600;z-index:300;display:none;text-align:center;max-width:90%}
</style>
</head>
<body>
<header><h1>🎣 Дневник Рыбака v10.1</h1><span id="nb" class="badge">Онлайн</span></header>
<div id="toast" class="toast"></div>

<div id="scr-trips" class="box scr act">
  <div class="promo-card">
    <img src="author.jpg" alt="Nutty Fisher" class="promo-img" onerror="this.style.display='none'">
    <div class="promo-info">
      <div class="promo-sub">Программа создана</div>
      <div class="promo-title">Nutty Fisher — рыбалка с гидом</div>
      <a href="https://t.me" target="_blank" class="promo-link">✈️ t.me/Nutty_Fish ↗</a>
    </div>
  </div>
  <button class="btn bp bb" onclick="startNewTrip()">🎣 НАЧАТЬ НОВУЮ РЫБАЛКУ</button>
  <button id="syncBtn" class="btn bw" style="display:none" onclick="syncAllWeather()">🔄 Догрузить погоду и место</button>
  <div id="tripsList"></div>
</div>

<div id="scr-detail" class="box scr">
  <button class="btn bsec bsm" style="margin-bottom:12px" onclick="backToTrips()">← Назад ко всем выездам</button>
  <div id="tripHeader" class="card"></div>
  <button id="detSyncBtn" class="btn bw" style="display:none" onclick="syncSingleTripWeather()">🔄 Загрузить погоду и место</button>
  <button class="btn bs bb" onclick="addCatchPoint()">📍 + ДОБАВИТЬ ТОЧКУ / УЛОВ</button>
  <h3 style="margin:16px 0 10px;font-size:17px">Точки и уловы за этот день:</h3>
  <div id="catchesList"></div>
</div>

<div id="scr-analytics" class="box scr">
  <div class="card">
    <h3 style="margin-top:0">Фильтры анализа</h3>
    <div class="r2">
      <div><label>Вид рыбы</label><select id="fFish" onchange="renderAnalytics()"><option value="ALL">Вся рыба</option><option value="Щука">Щука</option><option value="Судак">Судак</option><option value="Окунь">Окунь</option><option value="Жерех">Жерех</option></select></div>
      <div><label>Водоем</label><select id="fSpot" onchange="renderAnalytics()"><option value="ALL">Все водоемы</option></select></div>
    </div>
  </div>
  <div id="anOut"></div>
  <button class="btn bp" style="margin-top:12px" onclick="copyForAI()">📋 Скопировать отчет для ИИ</button>
</div>

<div id="scr-settings" class="box scr">
  <div class="card">
    <h3 style="margin-top:0">Автор приложения</h3>
    <p style="font-size:13px;color:var(--mut);margin-top:0">Программа создана: <b>Nutty Fisher — рыбалка с гидом</b>.<br>Канал в Telegram: <a href="https://t.me" target="_blank" style="color:var(--acc)">t.me/Nutty_Fish</a></p>
  </div>
  <div class="card">
    <h3 style="margin-top:0">Резервная копия базы</h3>
    <p style="font-size:13px;color:var(--mut);margin-top:0">Сохраняйте копию в «Файлы» на телефон, чтобы не потерять записи.</p>
    <button class="btn bsec" style="margin-bottom:10px" onclick="exportData()">⬇️ Сохранить базу в файл (JSON)</button>
    <input type="file" id="impFile" accept=".json" style="display:none" onchange="importData(event)">
    <button class="btn bsec" onclick="document.getElementById('impFile').click()">⬆️ Восстановить из файла</button>
  </div>
</div>

<div id="tripModal" class="modal">
  <div class="mc">
    <div class="mh"><h3 style="margin:0">Параметры выезда</h3><button class="cbtn" onclick="closeTripModal()">&times;</button></div>
    <div id="tGps" style="font-size:13px;color:var(--acc);margin-bottom:10px"></div>
    <button type="button" class="btn bsec bsm" style="margin-bottom:14px" onclick="retryTripGps()">📡 Обновить GPS и место</button>
    <label>Водоем / Район (определяется само или впишите)</label><input type="text" id="tSpot" placeholder="Например: Ладога, Кобона">
    <div id="sChips" class="cg"></div>
    <label>Оценка рыбалки за день</label>
    <div class="stars" id="tStars">
      <button type="button" class="sbtn" onclick="setTripRating(1)">1★</button>
      <button type="button" class="sbtn" onclick="setTripRating(2)">2★</button>
      <button type="button" class="sbtn" onclick="setTripRating(3)">3★</button>
      <button type="button" class="sbtn" onclick="setTripRating(4)">4★</button>
      <button type="button" class="sbtn" onclick="setTripRating(5)">5★</button>
    </div>
    <label>Заметки по дню</label><textarea id="tNotes" rows="3" placeholder="Смена погоды, итоги дня..."></textarea>
    <button class="btn bp" style="margin-bottom:10px" onclick="saveTripDetails()">💾 Сохранить</button>
    <button class="btn bd" onclick="deleteTrip()">🗑 Удалить день</button>
  </div>
</div>

<div id="catchModal" class="modal">
  <div class="mc">
    <div class="mh"><h3 style="margin:0">Точка / Улов</h3><button class="cbtn" onclick="closeCatchModal()">&times;</button></div>
    <div id="cWeather" class="wb"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap">
      <div id="cGps" style="font-size:13px;color:var(--acc)"></div>
      <a id="cMapBtn" href="#" target="_blank" class="maplink">🗺 Открыть в Яндекс Картах ↗</a>
    </div>
    <button type="button" class="btn bsec bsm" style="margin-bottom:14px" onclick="retryCatchGps()">📡 Поймать GPS точки</button>
    <label>Название точки</label><input type="text" id="cPlace" placeholder="Свал у бакена, коряжник...">
    <label>Пойманная рыба и вес (кг)</label>
    <div class="cg" id="fishChips">
      <div class="chip" onclick="toggleFish('Щука')">Щука</div>
      <div class="chip" onclick="toggleFish('Судак')">Судак</div>
      <div class="chip" onclick="toggleFish('Окунь')">Окунь</div>
      <div class="chip" onclick="toggleFish('Жерех')">Жерех</div>
    </div>
    <div id="fwBox" style="margin-bottom:14px"></div>
    <div class="r2">
      <div><label>Темп. воды (°C)</label><input type="number" step="0.1" id="cWater" placeholder="14.5"></div>
      <div><label>Глубина (м)</label><input type="number" step="0.5" id="cDepth" placeholder="6.5"></div>
    </div>
    <label>Приманка, проводка, эхолот</label><textarea id="cNotes" rows="3" placeholder="Цвет, вес груза..."></textarea>
    <button class="btn bp" style="margin-bottom:10px" onclick="saveCatchDetails()">💾 Сохранить точку</button>
    <button class="btn bd" onclick="deleteCatch()">🗑 Удалить точку</button>
  </div>
</div>

<nav>
  <button class="ni act" onclick="switchTab('trips',this)"><span style="font-size:22px">📒</span><span>Рыбалки</span></button>
  <button class="ni" onclick="switchTab('analytics',this)"><span style="font-size:22px">📊</span><span>Аналитика</span></button>
  <button class="ni" onclick="switchTab('settings',this)"><span style="font-size:22px">⚙️</span><span>База</span></button>
</nav>

<script>
const FB_COORDS={lat:59.9386,lon:30.3141};
let trips=JSON.parse(localStorage.getItem('fishing_trips_v4')||'[]'),actTrip=null,actCatch=null,tmpRat=3,tmpFish={};
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').then(r=>r.update()).catch(()=>{});
function updNet(){const b=document.getElementById('nb');b.textContent=navigator.onLine?'Онлайн':'Офлайн';b.classList.toggle('off',!navigator.onLine)}
window.addEventListener('online',updNet);window.addEventListener('offline',updNet);updNet();
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',3500)}
function fmtDate(d){if(!d||!d.includes('-'))return d||'';const p=d.split('-');return p.length===3?`${p[2]}.${p[1]}.${p[0]}`:d}
function yandexMapUrl(lat,lon){const host=['https://','yandex.ru','/maps/'].join('');return `${host}?pt=${lon},${lat}&z=15&l=map`}
function switchTab(t,el){
  document.querySelectorAll('.scr').forEach(s=>s.classList.remove('act'));
  document.getElementById('scr-'+t).classList.add('act');
  document.querySelectorAll('.ni').forEach(n=>n.classList.remove('act'));
  if(el)el.classList.add('act');
  if(t==='trips')renderTrips();
  if(t==='analytics'){popSpots();renderAnalytics()}
}
function getGps(ok,fail){
  if(!navigator.geolocation){fail();return}
  navigator.geolocation.getCurrentPosition(p=>ok(+p.coords.latitude.toFixed(5),+p.coords.longitude.toFixed(5)),()=>fail(),{enableHighAccuracy:true,timeout:10000,maximumAge:60000});
}
function nowStr(){
  const n=new Date(),y=n.getFullYear(),m=String(n.getMonth()+1).padStart(2,'0'),d=String(n.getDate()).padStart(2,'0'),h=String(n.getHours()).padStart(2,'0'),mi=String(n.getMinutes()).padStart(2,'0');
  return{date:`${y}-${m}-${d}`,time:`${h}:${mi}`,hour:n.getHours()};
}
function getLastWater(tr){
  if(tr&&tr.catches)for(let c of tr.catches)if(c.waterTemp!==''&&c.waterTemp!=null)return c.waterTemp;
  for(let t of trips)if(t.catches)for(let c of t.catches)if(c.waterTemp!==''&&c.waterTemp!=null)return c.waterTemp;
  return '';
}
async function detectPlaceName(lat,lon){
  try{
    const osmHost=['https://','nominatim.','openstreetmap.org','/reverse'].join('');
    const d=await fetchTimeout(`${osmHost}?format=json&lat=${lat}&lon=${lon}&accept-language=ru&zoom=13`,6000);
    if(d&&d.address){
      const a=d.address;
      const water=a.water||a.lake||a.river||a.bay||'';
      const place=a.village||a.town||a.city||a.municipality||a.county||a.state||'';
      const arr=[water,place].filter(Boolean);
      if(arr.length)return arr.join(', ');
    }
  }catch(e){}
  try{
    const bdcHost=['https://','a'+'pi.','bigdatacloud.net','/data/reverse-geocode-client'].join('');
    const data=await fetchTimeout(`${bdcHost}?latitude=${lat}&longitude=${lon}&localityLanguage=ru`,5000);
    const parts=[];
    if(data.locality)parts.push(data.locality);
    else if(data.city)parts.push(data.city);
    if(data.principalSubdivision&&!parts.includes(data.principalSubdivision))parts.push(data.principalSubdivision);
    if(parts.length)return parts.join(', ');
  }catch(e){}
  return '';
}
async function applyAutoPlace(tr){
  if(!navigator.onLine)return;
  const name=await detectPlaceName(tr.lat,tr.lon);
  if(name&&!tr.spotName){
    tr.spotName=name;saveTrips();
    if(actTrip===tr.id){const inp=document.getElementById('tSpot');if(inp&&!inp.value)inp.value=name;renderDetail()}
    renderTrips();
  }
}
function startNewTrip(){
  const t=nowStr(),nt={id:Date.now().toString(),date:t.date,startTime:t.time,lat:FB_COORDS.lat,lon:FB_COORDS.lon,exactGps:false,spotName:'',rating:3,notes:'',weatherLoaded:false,weatherSummary:null,hourlyWeather:null,catches:[]};
  trips.unshift(nt);saveTrips();openTripDetail(nt.id);openTripModal();toast('День создан! Определяю GPS и место...');
  getGps(
    (la,lo)=>{nt.lat=la;nt.lon=lo;nt.exactGps=true;saveTrips();updTGps(nt);renderDetail();applyAutoPlace(nt);if(navigator.onLine)fetchWeather(nt.id,true).then(()=>renderDetail())},
    ()=>{updTGps(nt);applyAutoPlace(nt);if(navigator.onLine)fetchWeather(nt.id,true).then(()=>renderDetail())}
  );
}
function retryTripGps(){
  const t=trips.find(x=>x.id===actTrip);if(!t)return;toast('Поиск спутников и места...');
  getGps((la,lo)=>{t.lat=la;t.lon=lo;t.exactGps=true;t.spotName='';saveTrips();updTGps(t);renderDetail();applyAutoPlace(t);toast('GPS и место обновлены!')},()=>toast('Спутники не отвечают'));
}
function updTGps(t){const e=document.getElementById('tGps');e.textContent=t.exactGps?`✅ Точный GPS: ${t.lat}, ${t.lon}`:`📍 Координаты района (${t.lat}, ${t.lon})`;e.style.color=t.exactGps?'var(--ok)':'var(--warn)'}
function addCatchPoint(){
  const tr=trips.find(x=>x.id===actTrip);if(!tr)return;
  const t=nowStr(),wt=getLastWater(tr),nc={id:Date.now().toString(),time:t.time,hour:t.hour,lat:tr.lat,lon:tr.lon,exactGps:false,placeName:'',catchItems:[],waterTemp:wt,depth:'',notes:''};
  tr.catches.unshift(nc);saveTrips();openCatchModal(nc.id);
  toast(wt!==''?`Точка добавлена (вода ${wt}°C)`:'Точка добавлена!');
  getGps((la,lo)=>{nc.lat=la;nc.lon=lo;nc.exactGps=true;if(!tr.exactGps){tr.lat=la;tr.lon=lo;tr.exactGps=true;applyAutoPlace(tr)}saveTrips();updCGps(nc);renderDetail()},()=>updCGps(nc));
  if(!tr.weatherLoaded&&navigator.onLine)fetchWeather(tr.id,true).then(()=>{renderDetail();renderCWeather(tr,nc)});
}
function retryCatchGps(){
  const tr=trips.find(x=>x.id===actTrip),c=tr?.catches.find(x=>x.id===actCatch);if(!c)return;toast('Поиск спутников...');
  getGps((la,lo)=>{c.lat=la;c.lon=lo;c.exactGps=true;if(!tr.exactGps){tr.lat=la;tr.lon=lo;tr.exactGps=true;applyAutoPlace(tr)}saveTrips();updCGps(c);renderDetail();toast('GPS точки обновлен!')},()=>toast('Спутники не пойманы'));
}
function updCGps(c){
  const e=document.getElementById('cGps'),m=document.getElementById('cMapBtn');
  e.textContent=c.exactGps?`✅ GPS: ${c.lat}, ${c.lon}`:`📍 Район: ${c.lat}, ${c.lon}`;
  e.style.color=c.exactGps?'var(--ok)':'var(--warn)';
  if(m&&c.lat&&c.lon)m.href=yandexMapUrl(c.lat,c.lon);
}
function renderCWeather(tr,c){
  const b=document.getElementById('cWeather');
  if(tr&&tr.weatherLoaded&&tr.hourlyWeather&&tr.hourlyWeather[c.hour]){
    const hw=tr.hourlyWeather[c.hour],w=tr.weatherSummary;
    b.innerHTML=`<div style="font-weight:700;color:var(--acc);margin-bottom:6px">🌤 Погода (${fmtDate(tr.date)} в ${c.time}):</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:6px"><div>🌡 Воздух: <b>${hw.temp}°C</b></div><div>🧭 Давление: <b>${hw.pressMm} мм</b></div><div>💨 Ветер: <b>${hw.windDir} ${hw.windMs} м/с</b></div><div>🌙 Луна: <b>${w.moon}</b></div></div><div style="font-size:12px;color:#cbd5e1;border-top:1px solid rgba(255,255,255,.1);padding-top:6px"><div>📉 <b>Давление (3 дн):</b> ${w.pressTrend}</div><div>🌬 <b>Ветер (3д ➔ выезд):</b> ${w.windChain}</div></div>`;
  }else{
    b.innerHTML=`<div style="color:var(--warn);display:flex;justify-content:space-between;align-items:center;gap:8px"><span>⏳ Погода не загружена</span><button type="button" class="btn bw bsm" style="margin:0" onclick="loadWFromCatch()">🔄 Загрузить</button></div>`;
  }
}
async function loadWFromCatch(){
  document.getElementById('cWeather').innerHTML='<div style="color:var(--acc)">⏳ Загружаю погоду...</div>';
  const ok=await fetchWeather(actTrip,false),tr=trips.find(x=>x.id===actTrip),c=tr?.catches.find(x=>x.id===actCatch);
  if(tr&&c){renderCWeather(tr,c);renderDetail();if(ok)toast('Погода загружена!')}
}
function degToDir(deg){
  const dirs=['С','С-С-В','С-В','В-С-В','В','В-Ю-В','Ю-В','Ю-Ю-В','Ю','Ю-Ю-З','Ю-З','З-Ю-З','З','З-С-З','С-З','С-С-З'];
  return dirs[Math.round(deg/22.5)%16];
}
function wmoText(code){
  if(code===0)return'Ясно';if(code<=3)return'Облачно';if(code<=48)return'Туман';
  if(code<=67)return'Дождь';if(code<=77)return'Снег';if(code<=82)return'Ливень';if(code<=86)return'Снегопад';return'Гроза';
}
function getMoonPhaseRU(dateStr){
  const d=new Date(dateStr+'T12:00:00'),lp=2551443,now=d.getTime()/1000,newMoon=new Date('1970-01-07T20:35:00Z').getTime()/1000;
  const phase=((now-newMoon)%lp)/lp;
  if(phase<0.0625||phase>=0.9375)return'Новолуние';if(phase<0.1875)return'Растущий серп';
  if(phase<0.3125)return'Первая четверть';if(phase<0.4375)return'Растущая луна';
  if(phase<0.5625)return'Полнолуние';if(phase<0.6875)return'Убывающая луна';
  if(phase<0.8125)return'Последняя четверть';return'Убывающий серп';
}
function minusDays(ds,n){const d=new Date(ds+'T12:00:00');d.setDate(d.getDate()-n);return d.toISOString().split('T')[0]}
async function fetchTimeout(url,ms=10000){
  const ctrl=new AbortController(),id=setTimeout(()=>ctrl.abort(),ms);
  try{const r=await fetch(url,{signal:ctrl.signal});clearTimeout(id);return await r.json()}catch(e){clearTimeout(id);throw new Error(e.name==='AbortError'?'Таймаут 10 сек. Проверьте интернет.':'Нет связи с сервером.')}
}
async function fetchWeather(tid,silent=false){
  const tr=trips.find(x=>x.id===tid);if(!tr)return false;
  const la=tr.lat||FB_COORDS.lat,lo=tr.lon||FB_COORDS.lon;
  const startDt=minusDays(tr.date,3),endDt=tr.date;
  const host=['https://','a'+'pi.','open-meteo.com','/v1/forecast'].join('');
  const url=`${host}?latitude=${la}&longitude=${lo}&hourly=temperature_2m,surface_pressure,wind_speed_10m,wind_direction_10m,weather_code&wind_speed_unit=ms&timezone=auto&start_date=${startDt}&end_date=${endDt}`;
  try{
    if(!tr.spotName){const pName=await detectPlaceName(la,lo);if(pName)tr.spotName=pName}
    const data=await fetchTimeout(url,10000);
    if(data.error)throw new Error(data.reason||'Ошибка Open-Meteo');
    const h=data.hourly;
    const getSample=(idx)=>({temp:Math.round(h.temperature_2m[idx]),pressMm:Math.round(h.surface_pressure[idx]*0.750062),windMs:+(h.wind_speed_10m[idx]).toFixed(1),windDir:degToDir(h.wind_direction_10m[idx]),cond:wmoText(h.weather_code[idx])});
    const d3=getSample(12),d2=getSample(36),d1=getSample(60),d0=getSample(84);
    const hrs=[];for(let i=72;i<96;i++)hrs.push(getSample(i));
    const pd=d0.pressMm-d3.pressMm,td=d0.temp-d3.temp;
    let pt=`Стабильное (${pd>=0?'+':''}${pd} мм)`;if(pd>=5)pt=`Рост (+${pd} мм)`;if(pd<=-5)pt=`Падение (${pd} мм)`;
    let tt=`Ровно (${td>=0?'+':''}${td}°C)`;if(td>=3)tt=`Потепление (+${td}°C)`;if(td<=-3)tt=`Похолодание (${td}°C)`;
    tr.weatherSummary={morning:hrs[8],day:hrs[14],evening:hrs[20],pressMm:d0.pressMm,windDir:d0.windDir,moon:getMoonPhaseRU(tr.date),pressDiff:pd,pressTrend:pt,tempDiff:td,tempTrend:tt,windChain:`${d3.windDir}(${d3.windMs}) ➔ ${d2.windDir}(${d2.windMs}) ➔ ${d1.windDir}(${d1.windMs}) ➔ ${d0.windDir}(${d0.windMs} м/с)`};
    tr.hourlyWeather=hrs;tr.weatherLoaded=true;saveTrips();return true;
  }catch(e){if(!silent)alert('Ошибка: '+e.message);return false}
}
async function syncAllWeather(){
  const b=document.getElementById('syncBtn'),pend=trips.filter(t=>!t.weatherLoaded);if(!pend.length)return;
  b.disabled=true;b.textContent='⏳ Загружаю погоду и место...';
  try{let ok=0;for(let t of pend)if(await fetchWeather(t.id,false))ok++;if(ok)toast(`Загружено (${ok} дн.)!`)}finally{b.disabled=false;renderTrips();if(actTrip)renderDetail()}
}
async function syncSingleTripWeather(){
  const b=document.getElementById('detSyncBtn');b.disabled=true;b.textContent='⏳ Загружаю...';
  try{if(await fetchWeather(actTrip,false))toast('Погода и место загружены!')}finally{b.disabled=false;b.textContent='🔄 Загрузить погоду и место';renderDetail()}
}
function renderTrips(){
  const l=document.getElementById('tripsList'),pc=trips.filter(t=>!t.weatherLoaded).length,sb=document.getElementById('syncBtn');
  sb.style.display=pc>0?'flex':'none';if(pc>0)sb.innerHTML=`🔄 Догрузить погоду и место (${pc})`;
  if(!trips.length){l.innerHTML='<div class="card" style="text-align:center;color:var(--mut);padding:30px 16px">Нажмите <b>«НАЧАТЬ НОВУЮ РЫБАЛКУ»</b> в начале выезда.</div>';return}
  l.innerHTML=trips.map(t=>{
    const st='★'.repeat(t.rating)+'☆'.repeat(5-t.rating),fs={};
    t.catches.forEach(c=>(c.catchItems||[]).forEach(i=>{fs[i.name]=(fs[i.name]||0)+(parseFloat(i.weight)||0)}));
    const ft=Object.entries(fs).map(([n,w])=>`<span class="tag tf">${n}${w>0?': '+w.toFixed(2).replace(/\.00$/,'')+' кг':''}</span>`).join('');
    let wb='';
    if(t.weatherLoaded&&t.weatherSummary){
      const w=t.weatherSummary;
      wb=`<div class="wb" style="margin-top:10px;margin-bottom:0"><div class="dp"><div class="pi"><b>Утро 08:00</b><br>${w.morning.temp}°C, ${w.morning.windDir}${w.morning.windMs}м/с<br><span style="color:var(--mut)">${w.morning.cond}</span></div><div class="pi"><b>День 14:00</b><br>${w.day.temp}°C, ${w.day.windDir}${w.day.windMs}м/с<br><span style="color:var(--mut)">${w.day.cond}</span></div><div class="pi"><b>Вечер 20:00</b><br>${w.evening.temp}°C, ${w.evening.windDir}${w.evening.windMs}м/с<br><span style="color:var(--mut)">${w.evening.cond}</span></div></div><div class="tb"><div>🧭 <b>Давление:</b> ${w.pressMm} мм (${w.pressTrend}) • 🌙 ${w.moon}</div><div>🌡 <b>Воздух (3 дн):</b> ${w.tempTrend}</div><div>🌬 <b>Ветер (3д ➔ выезд):</b> ${w.windChain}</div></div></div>`;
    }
    return`<div class="card" onclick="openTripDetail('${t.id}')"><div class="ch"><div><div class="st">${t.spotName||'Рыбалка без названия'}</div><div class="ds">${fmtDate(t.date)} • Точек: <b>${t.catches.length}</b> • <span style="color:var(--warn)">${st}</span></div></div><span class="pill ${t.weatherLoaded?'pd':'pp'}">${t.weatherLoaded?'✅ Погода есть':'⏳ Ждет сеть'}</span></div><div class="tags">${ft}</div>${wb}</div>`;
  }).join('');
}
function openTripDetail(id){actTrip=id;document.querySelectorAll('.scr').forEach(s=>s.classList.remove('act'));document.getElementById('scr-detail').classList.add('act');renderDetail()}
function backToTrips(){actTrip=null;switchTab('trips',document.querySelectorAll('.ni')[0])}
function renderDetail(){
  const tr=trips.find(t=>t.id===actTrip);if(!tr)return;
  document.getElementById('detSyncBtn').style.display=tr.weatherLoaded?'none':'flex';
  const st='★'.repeat(tr.rating)+'☆'.repeat(5-tr.rating);let wh='';
  if(tr.weatherLoaded&&tr.weatherSummary){
    const w=tr.weatherSummary;
    wh=`<div class="wb" style="margin-top:10px;margin-bottom:0"><div class="dp"><div class="pi"><b>Утро 08:00</b><br>${w.morning.temp}°C, ${w.morning.pressMm}мм<br>${w.morning.windDir}${w.morning.windMs}м/с<br><span style="color:var(--mut)">${w.morning.cond}</span></div><div class="pi"><b>День 14:00</b><br>${w.day.temp}°C, ${w.day.pressMm}мм<br>${w.day.windDir}${w.day.windMs}м/с<br><span style="color:var(--mut)">${w.day.cond}</span></div><div class="pi"><b>Вечер 20:00</b><br>${w.evening.temp}°C, ${w.evening.pressMm}мм<br>${w.evening.windDir}${w.evening.windMs}м/с<br><span style="color:var(--mut)">${w.evening.cond}</span></div></div><div class="tb"><div>📉 <b>Давление (3 дн):</b> ${w.pressTrend} • 🌙 ${w.moon}</div><div>🌡 <b>Воздух (3 дн):</b> ${w.tempTrend}</div><div>🌬 <b>Ветер (3д ➔ выезд):</b> ${w.windChain}</div></div></div>`;
  }
  document.getElementById('tripHeader').innerHTML=`<div class="ch"><div><div class="st">${tr.spotName||'Рыбалка без названия'}</div><div class="ds">${fmtDate(tr.date)} (старт ${tr.startTime}) • <span style="color:var(--warn)">${st}</span></div></div><button class="btn bsec bsm" onclick="openTripModal()">✏️ Изменить</button></div>${tr.notes?`<div style="font-size:14px;margin-top:6px">📝 ${tr.notes}</div>`:''}${wh}`;
  const cl=document.getElementById('catchesList');
  if(!tr.catches.length){cl.innerHTML='<div class="card" style="text-align:center;color:var(--mut)">Пока нет точек. Нажмите зеленую кнопку выше.</div>';return}
  cl.innerHTML=tr.catches.map(c=>{
    const ft=(c.catchItems||[]).map(i=>`<span class="tag tf">${i.name}${i.weight?' ('+i.weight+' кг)':''}</span>`).join('');
    const wt=c.waterTemp!==''?`<span class="tag">🌡 Вода: ${c.waterTemp}°C</span>`:'';
    const dt=c.depth!==''?`<span class="tag">⚓ Глубина: ${c.depth} м</span>`:'';
    let hwHtml='';
    if(tr.weatherLoaded&&tr.hourlyWeather&&tr.hourlyWeather[c.hour]){const hw=tr.hourlyWeather[c.hour];hwHtml=`<div style="font-size:12px;color:var(--acc);margin-top:6px">🌤 Погода в ${c.time}: ${hw.temp}°C, ${hw.pressMm} мм, ветер ${hw.windDir} ${hw.windMs} м/с (${hw.cond})</div>`}
    const mapBtn=c.lat&&c.lon?`<a href="${yandexMapUrl(c.lat,c.lon)}" target="_blank" class="maplink" onclick="event.stopPropagation()">🗺 ${c.lat}, ${c.lon} ↗</a>`:'';
    return`<div class="ci" onclick="openCatchModal('${c.id}')"><div class="chead"><span class="ctime">⏰ ${c.time} ${c.placeName?'— '+c.placeName:''}</span>${mapBtn}</div><div class="tags">${ft}${wt}${dt}</div>${c.notes?`<div style="font-size:14px">${c.notes}</div>`:''}${hwHtml}</div>`;
  }).join('');
}
function openTripModal(){
  const tr=trips.find(t=>t.id===actTrip);if(!tr)return;updTGps(tr);
  document.getElementById('tSpot').value=tr.spotName;document.getElementById('tNotes').value=tr.notes;setTripRating(tr.rating);
  const us=[...new Set(trips.map(t=>t.spotName).filter(Boolean))];
  document.getElementById('sChips').innerHTML=us.slice(0,6).map(s=>`<div class="chip sc" onclick="document.getElementById('tSpot').value='${s}'">${s}</div>`).join('');
  document.getElementById('tripModal').classList.add('open');
}
function closeTripModal(){document.getElementById('tripModal').classList.remove('open')}
function setTripRating(r){tmpRat=r;document.querySelectorAll('#tStars .sbtn').forEach((b,i)=>b.classList.toggle('act',i<r))}
function saveTripDetails(){const tr=trips.find(t=>t.id===actTrip);if(!tr)return;tr.spotName=document.getElementById('tSpot').value.trim();tr.rating=tmpRat;tr.notes=document.getElementById('tNotes').value.trim();saveTrips();renderDetail();closeTripModal();toast('Сохранено')}
function deleteTrip(){if(confirm('Удалить весь этот день?')){trips=trips.filter(t=>t.id!==actTrip);saveTrips();closeTripModal();backToTrips()}}
function openCatchModal(cid){
  actCatch=cid;const tr=trips.find(t=>t.id===actTrip),c=tr?.catches.find(x=>x.id===cid);if(!c)return;
  renderCWeather(tr,c);updCGps(c);
  document.getElementById('cPlace').value=c.placeName;document.getElementById('cWater').value=c.waterTemp;document.getElementById('cDepth').value=c.depth;document.getElementById('cNotes').value=c.notes;
  tmpFish={};(c.catchItems||[]).forEach(i=>tmpFish[i.name]=i.weight||'');renderFishUI();
  document.getElementById('catchModal').classList.add('open');
}
function closeCatchModal(){document.getElementById('catchModal').classList.remove('open')}
function toggleFish(n){if(Object.prototype.hasOwnProperty.call(tmpFish,n))delete tmpFish[n];else tmpFish[n]='';renderFishUI()}
function updWeight(n,v){tmpFish[n]=v}
function renderFishUI(){
  document.querySelectorAll('#fishChips .chip').forEach(c=>c.classList.toggle('sel',Object.prototype.hasOwnProperty.call(tmpFish,c.textContent)));
  const b=document.getElementById('fwBox'),ks=Object.keys(tmpFish);
  b.innerHTML=ks.length?ks.map(n=>`<div class="fwr"><span>🐟 ${n} (кг):</span><input type="number" step="0.05" placeholder="Вес, кг" value="${tmpFish[n]}" oninput="updWeight('${n}',this.value)"></div>`).join(''):'';
}
function saveCatchDetails(){
  const tr=trips.find(t=>t.id===actTrip),c=tr?.catches.find(x=>x.id===actCatch);if(!c)return;
  c.placeName=document.getElementById('cPlace').value.trim();
  c.catchItems=Object.entries(tmpFish).map(([n,w])=>({name:n,weight:w.trim()}));
  c.waterTemp=document.getElementById('cWater').value;c.depth=document.getElementById('cDepth').value;c.notes=document.getElementById('cNotes').value.trim();
  saveTrips();renderDetail();closeCatchModal();toast('Точка сохранена');
}
function deleteCatch(){if(confirm('Удалить точку?')){const tr=trips.find(t=>t.id===actTrip);if(tr){tr.catches=tr.catches.filter(x=>x.id!==actCatch);saveTrips();renderDetail()}closeCatchModal()}}
function saveTrips(){localStorage.setItem('fishing_trips_v4',JSON.stringify(trips))}
function popSpots(){const s=document.getElementById('fSpot'),sp=[...new Set(trips.map(t=>t.spotName).filter(Boolean))];s.innerHTML='<option value="ALL">Все водоемы</option>'+sp.map(x=>`<option value="${x}">${x}</option>`).join('')}
function renderAnalytics(){
  const out=document.getElementById('anOut'),ff=document.getElementById('fFish').value,sf=document.getElementById('fSpot').value;
  let fl=trips.filter(t=>t.weatherLoaded&&t.weatherSummary);
  if(sf!=='ALL')fl=fl.filter(t=>t.spotName===sf);
  if(ff!=='ALL')fl=fl.filter(t=>t.catches.some(c=>(c.catchItems||[]).some(i=>i.name===ff)));
  if(!fl.length){out.innerHTML='<div class="card" style="color:var(--mut);text-align:center">Нет выездов с загруженной погодой.</div>';return}
  const gt=fl.filter(t=>t.rating>=4),bt=fl.filter(t=>t.rating<=2);
  const avg=(a,fn)=>a.length?(a.reduce((x,y)=>x+fn(y),0)/a.length).toFixed(1):'—';
  const top=a=>{if(!a.length)return'—';const c={};a.forEach(x=>c[x]=(c[x]||0)+1);return Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0]};
  const gc=gt.flatMap(t=>t.catches).filter(c=>ff==='ALL'||(c.catchItems||[]).some(i=>i.name===ff));
  let tw=0;fl.forEach(t=>t.catches.forEach(c=>(c.catchItems||[]).forEach(i=>{if(ff==='ALL'||i.name===ff)tw+=parseFloat(i.weight)||0})));
  out.innerHTML=`<div class="card"><div class="scard" style="margin:0"><div class="stitle">Общий вес (${ff==='ALL'?'вся рыба':ff})</div><div class="sval" style="color:var(--acc);font-size:20px">⚖️ ${tw.toFixed(2).replace(/\.00$/,'')} кг</div></div></div><div class="card"><h3 style="margin-top:0;color:var(--ok)">✅ В ПЛЮС (4–5★: ${gt.length} выездов)</h3><div class="scard"><div class="stitle">Давление и тренд (3 дн)</div><div class="sval" style="color:var(--ok)">${avg(gt,t=>t.weatherSummary.pressMm)} мм (сдвиг: ${avg(gt,t=>t.weatherSummary.pressDiff)} мм)</div></div><div class="scard"><div class="stitle">Лучший ветер и Луна</div><div class="sval">${top(gt.map(t=>t.weatherSummary.windDir))} • ${top(gt.map(t=>t.weatherSummary.moon))}</div></div><div class="scard"><div class="stitle">Рабочая вода и глубина</div><div class="sval">🌡 ${avg(gc.filter(c=>c.waterTemp!==''),c=>+c.waterTemp)}°C • ⚓ ${avg(gc.filter(c=>c.depth!==''),c=>+c.depth)} м</div></div></div><div class="card"><h3 style="margin-top:0;color:var(--err)">⛔ В МИНУС (1–2★: ${bt.length} выездов)</h3><div class="scard"><div class="stitle">Давление при пролетах</div><div class="sval" style="color:var(--err)">${avg(bt,t=>t.weatherSummary.pressMm)} мм (сдвиг: ${avg(bt,t=>t.weatherSummary.pressDiff)} мм)</div></div><div class="scard"><div class="stitle">Неудачный ветер и Луна</div><div class="sval">${top(bt.map(t=>t.weatherSummary.windDir))} • ${top(bt.map(t=>t.weatherSummary.moon))}</div></div></div>`;
}
function copyForAI(){
  if(!trips.length)return;
  let tx="Анализ моих рыболовных выездов:\n\n";
  trips.forEach((t,i)=>{
    tx+=`=== ВЫЕЗД ${i+1}: ${fmtDate(t.date)} | ${t.spotName||'Без названия'} | Оценка: ${t.rating}/5 ===\n`;
    if(t.weatherLoaded&&t.weatherSummary){const w=t.weatherSummary;tx+=`Погода: Утро ${w.morning.temp}°C (${w.morning.cond}), День ${w.day.temp}°C (${w.day.cond}), Вечер ${w.evening.temp}°C (${w.evening.cond}). Давление: ${w.pressMm}мм (${w.pressTrend}), Воздух 3дн: ${w.tempTrend}, Ветер 3дн: ${w.windChain}, Луна: ${w.moon}.\n`}
    if(t.notes)tx+=`Заметка: ${t.notes}\n`;
    t.catches.forEach(c=>{const fs=(c.catchItems||[]).map(x=>`${x.name}${x.weight?' '+x.weight+'кг':''}`).join(', ')||'нет';tx+=`  - ${c.time} (${c.placeName||'Точка'}): [${fs}], Вода ${c.waterTemp||'?'}°C, Глубина ${c.depth||'?'}м. ${c.notes||''}\n`});
    tx+="\n";
  });
  navigator.clipboard.writeText(tx).then(()=>toast('Отчет скопирован!'));
}
function exportData(){const n=nowStr(),b=new Blob([JSON.stringify(trips,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`fishing_${fmtDate(n.date)}.json`;a.click()}
function importData(e){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>{try{const d=JSON.parse(ev.target.result);if(Array.isArray(d)){trips=d;saveTrips();renderTrips();toast('База восстановлена!')}}catch(err){alert('Ошибка файла')}};r.readAsText(f)}
renderTrips();
</script>
</body>
</html>
