const API_BASE = window.TOP_SERVICE_API || "";
const WHATSAPP = "77752757063";
const CITIES = [
 ["Атырау",47.0945,51.9238],["Ақтау",43.6532,51.1975],["Ақтөбе",50.2839,57.1670],
 ["Орал",51.2278,51.3865],["Астана",51.1694,71.4491],["Алматы",43.2389,76.8897],
 ["Шымкент",42.3417,69.5901],["Қарағанды",49.8064,73.0855],["Қызылорда",44.8488,65.4823],
 ["Тараз",42.9000,71.3667],["Павлодар",52.2873,76.9674],["Өскемен",49.9483,82.6278],
 ["Семей",50.4111,80.2275],["Қостанай",53.2144,63.6246],["Петропавл",54.8728,69.1430],
 ["Көкшетау",53.2833,69.3833],["Талдықорған",45.0156,78.3739],["Түркістан",43.3019,68.2699],
 ["Жезқазған",47.7833,67.7667],["Екібастұз",51.7237,75.3229],["Рудный",52.9729,63.1168],
 ["Теміртау",50.0549,72.9646],["Жаңаөзен",43.3412,52.8619],["Қонаев",43.8667,77.0667]
];
const CATEGORIES = [
 ["market","🛍️","Тауарлар","Сатып алу және сату"],
 ["auto","🚗","Автокөлік","Көлік және автобөлшек"],
 ["services","🛠️","Қызметтер","Мамандар мен шеберлер"],
 ["property","🏠","Жылжымайтын мүлік","Үй, пәтер, жер"],
 ["hotels","🏨","Қонақүйлер","Қонақүй және демалыс"],
 ["transport","🚕","Такси және жеткізу","Қала ішіндегі тасымал"],
 ["jobs","👷","Жұмыс","Жұмыс және маман іздеу"],
 ["other","📦","Басқа бөлімдер","Қосымша ұсыныстар"]
];
const DEMOS = [
 ["market","Балаларға арналған тауарлар","18 000 ₸","Жаңа тауарлар, бірнеше түрі бар.","🧸"],
 ["market","Үйге қажетті заттар","12 500 ₸","Сапалы, қолжетімді тұрмыстық тауарлар.","🪑"],
 ["market","Телефон аксессуарлары","3 000 ₸","Қап, әйнек және қуаттағыштар.","📱"],
 ["market","Киім және аяқкиім","8 000 ₸","Әйелдер мен ерлерге арналған киім.","👟"],
 ["market","Ас үй жабдықтары","15 000 ₸","Күнделікті қолдануға арналған заттар.","🍽️"],
 ["market","Балалар велосипеді","35 000 ₸","Жақсы жағдайда, келісім бар.","🚲"],
 ["auto","Автокөлік диагностикасы","5 000 ₸ бастап","Компьютерлік диагностика және кеңес.","🚘"],
 ["auto","Амортизатор прокачкасы","Келісімді","Амортизаторды тексеру және жөндеу.","🔧"],
 ["auto","Автобөлшектер","Келісімді","Жеңіл көлікке арналған бөлшектер.","⚙️"],
 ["auto","Тежегіш дискісін өңдеу","Келісімді","Тежегіш дискілерін проточка жасау.","🛞"],
 ["auto","Радиатор жуу","Келісімді","Пеш радиаторын шаю қызметі.","♨️"],
 ["auto","Көлік сатып алу/сату","Келісімді","Көлік туралы хабарландыру орналастыру.","🚙"],
 ["services","Сантехник қызметі","5 000 ₸ бастап","Үйдегі сантехникалық жұмыстар.","🚰"],
 ["services","Электрик қызметі","5 000 ₸ бастап","Электр желісін жөндеу және орнату.","💡"],
 ["services","Үй тазалау","10 000 ₸ бастап","Пәтер мен кеңсені тазалау.","🧹"],
 ["services","Жүк тасымалдау","Келісімді","Қала ішінде және қалааралық тасымал.","🚚"],
 ["services","Жөндеу шебері","Келісімді","Үй-жай жөндеу жұмыстары.","🧰"],
 ["services","Компьютер жөндеу","Келісімді","Компьютер және ноутбук жөндеу.","💻"],
 ["property","1 бөлмелі пәтер","Келісімді","Сату немесе жалға беру туралы хабарландыру.","🏢"],
 ["property","2 бөлмелі пәтер","Келісімді","Ыңғайлы орналасқан пәтер.","🏠"],
 ["property","Жеке үй","Келісімді","Үй сату/жалға беру.","🏡"],
 ["property","Жер телімі","Келісімді","Жер телімі туралы хабарландыру.","🌳"],
 ["property","Коммерциялық нысан","Келісімді","Дүкен, кеңсе немесе ғимарат.","🏬"],
 ["property","Пәтер жалға беру","Келісімді","Ұзақ және қысқа мерзімге.","🔑"],
 ["hotels","Қонақүй бөлмесі","18 000 ₸ / түн","Таза бөлме, алдын ала брондау.","🛎️"],
 ["hotels","Отбасылық демалыс орны","Келісімді","Отбасымен демалуға арналған орын.","🌴"],
 ["hotels","Хостел","6 000 ₸ / түн","Қолжетімді орналастыру.","🛏️"],
 ["hotels","Пәтер тәуліктік","15 000 ₸","Тәуліктік пәтер жалға беру.","🏙️"],
 ["hotels","Демалыс үйі","Келісімді","Демалыс күндеріне арналған орын.","🏕️"],
 ["hotels","Қонақүй қызметі","Келісімді","Қонақүй туралы ақпарат пен брондау.","🏨"],
 ["transport","Қала таксиі","1 000 ₸ бастап","Қала ішінде жолаушы тасымалы.","🚕"],
 ["transport","Әуежай трансфері","Келісімді","Әуежайдан күтіп алу және жеткізу.","✈️"],
 ["transport","Қалааралық такси","Келісімді","Қалааралық сапарлар.","🚖"],
 ["transport","Жүк жеткізу","Келісімді","Шағын және орта жүк жеткізу.","📦"],
 ["transport","Курьер қызметі","Келісімді","Құжат пен тапсырысты жеткізу.","🛵"],
 ["transport","Жүргізуші қызметі","Келісімді","Жеке жүргізуші қызметі.","🧑‍✈️"],
 ["jobs","Жұмысшы қажет","Келісімді","Жұмыс орны туралы хабарландыру.","👷"],
 ["jobs","Құрылыс маманы","Келісімді","Құрылыс және әрлеу жұмыстары.","🧱"],
 ["jobs","Кеңсе қызметкері","Келісімді","Бос жұмыс орны туралы ақпарат.","🧑‍💼"],
 ["jobs","Уақытша жұмыс","Келісімді","Күндік және уақытша жұмыс.","📋"],
 ["jobs","Жүргізуші қажет","Келісімді","Жүргізушіге арналған жұмыс.","🚚"],
 ["jobs","Маман қызметі","Келісімді","Өз қызметіңізді ұсыныңыз.","🧑‍🔧"],
 ["other","Оқу және курс","Келісімді","Оқу, тіл және кәсіби курстар.","📚"],
 ["other","Сұлулық қызметі","Келісімді","Шаштараз, маникюр және күтім.","💅"],
 ["other","Денсаулық қызметі","Келісімді","Клиника және маман туралы ақпарат.","🩺"],
 ["other","Спорт және фитнес","Келісімді","Спорт залдары мен жаттығулар.","🏋️"],
 ["other","Іс-шара қызметі","Келісімді","Той, фото және видео қызметтері.","🎉"],
 ["other","Үй жануарлары","Келісімді","Үй жануарлары мен керек-жарақтар.","🐾"]
];
let selectedCity = CITIES[0];
let activeCategory = "all";
let listings = [];
const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); }

function renderCategories(){
  $("categories").innerHTML = CATEGORIES.map(c=>`<button class="category" data-cat="${c[0]}"><span class="emoji">${c[1]}</span><strong>${c[2]}</strong><small>${c[3]}</small></button>`).join("");
}
function seedListings(){
  return DEMOS.map((d,i)=>({id:"demo-"+i,category:d[0],title:d[1],price:d[2],description:d[3],emoji:d[4],city:selectedCity[0],demo:true}));
}
function renderListings(){
  const query = $("searchInput").value.trim().toLowerCase();
  const shown = listings.filter(x=>(activeCategory==="all"||x.category===activeCategory) &&
    (x.city===selectedCity[0]||x.city==="Барлық қала") &&
    (!query||`${x.title} ${x.description} ${x.category}`.toLowerCase().includes(query)));
  $("listings").innerHTML = shown.map(x=>`<article class="listing">
    <div class="listing-art">${x.emoji||"📣"}</div><div class="listing-body">
    <h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.description)}</p>
    <div class="price">${escapeHtml(x.price||"Келісімді")}</div>
    <div class="listing-meta">📍 ${escapeHtml(x.city)} ${x.demo?"· Сынақ жарнама":""}</div>
    <div class="listing-actions"><a href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent("TOP SERVICE: "+x.title+" туралы ақпарат керек.")}" target="_blank" rel="noopener">WhatsApp</a><button data-share="${x.id}">Сілтемені бөлісу</button></div>
    </div></article>`).join("");
  $("emptyState").classList.toggle("hidden",shown.length>0);
  $("listingHeading").textContent=activeCategory==="all"?"Таңдаулы жарнамалар":(CATEGORIES.find(c=>c[0]===activeCategory)?.[2]||"Жарнамалар");
}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderCities(filter=""){
  $("cityList").innerHTML=CITIES.filter(c=>c[0].toLowerCase().includes(filter.toLowerCase())).map(c=>`<button class="city-option" data-city="${c[0]}">${c[0]}</button>`).join("");
}
async function loadWeather(){
  const [name,lat,lon]=selectedCity;
  try{
    const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;
    const r=await fetch(u); if(!r.ok)throw Error("weather"); const d=await r.json();
    $("weatherStatus").textContent=`${name}: қазір ${Math.round(d.current.temperature_2m)}°C · жел ${Math.round(d.current.wind_speed_10m)} км/сағ · бүгін ${Math.round(d.daily.temperature_2m_min[0])}°…${Math.round(d.daily.temperature_2m_max[0])}°C`;
  }catch{$("weatherStatus").textContent=`${name}: ауа райы дерегін қазір алу мүмкін болмады.`;}
}
async function loadCurrency(){
  try{
    const r=await fetch("https://open.er-api.com/v6/latest/KZT"); if(!r.ok)throw Error("currency"); const d=await r.json();
    const rate=d.rates;
    $("currencyStatus").textContent=`1 USD ≈ ${(1/rate.USD).toFixed(2)} ₸ · 1 EUR ≈ ${(1/rate.EUR).toFixed(2)} ₸ · 1 RUB ≈ ${(1/rate.RUB).toFixed(2)} ₸`;
  }catch{$("currencyStatus").textContent="Валюта дерегін қазір алу мүмкін болмады.";}
}
async function loadNews(){
  $("newsStatus").textContent=`${selectedCity[0]} қаласының жаңалықтары. Instagram жарияланымдарын автоматты көрсету үшін ресми API немесе жаңалық арнасының рұқсаты қажет.`;
}
function chooseCity(name){
  selectedCity=CITIES.find(c=>c[0]===name)||CITIES[0];
  $("cityButton").textContent=`📍 ${selectedCity[0]} ▾`;
  listings=seedListings(); activeCategory="all"; renderListings(); loadWeather(); loadNews();
  $("cityDialog").close();
  history.replaceState({}, "", `?city=${encodeURIComponent(selectedCity[0])}`);
}
$("cityButton").onclick=()=>{$("cityDialog").showModal();renderCities();};
$("citySearch").oninput=e=>renderCities(e.target.value);
$("cityList").onclick=e=>{const b=e.target.closest("[data-city]");if(b)chooseCity(b.dataset.city);};
$("loginButton").onclick=()=>$("loginDialog").showModal();
$("addListingButton").onclick=()=>$("listingDialog").showModal();
$("categories").onclick=e=>{const b=e.target.closest("[data-cat]");if(b){activeCategory=b.dataset.cat;renderListings();document.querySelector(".section-heading").scrollIntoView({behavior:"smooth"});}};
$("searchButton").onclick=()=>renderListings();
$("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")renderListings();});
$("listings").onclick=async e=>{const b=e.target.closest("[data-share]");if(!b)return;const url=new URL(location.href);url.searchParams.set("listing",b.dataset.share);try{await navigator.clipboard.writeText(url.toString());b.textContent="Көшірілді ✓";}catch{prompt("Сілтемені көшіріңіз:",url.toString());}};
$("sendListing").onclick=()=>{const t=$("newTitle").value.trim(),p=$("newPrice").value.trim(),d=$("newDescription").value.trim();if(!t){alert("Жарнама атауын жазыңыз.");return;}const msg=`TOP SERVICE жарнамасы\nҚала: ${selectedCity[0]}\nАтауы: ${t}\nБағасы: ${p||"Келісімді"}\nСипаттамасы: ${d}`;location.href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;};
const params=new URLSearchParams(location.search);const requested=params.get("city");if(requested&&CITIES.some(c=>c[0]===requested))selectedCity=CITIES.find(c=>c[0]===requested);
renderCategories();$("cityButton").textContent=`📍 ${selectedCity[0]} ▾`;listings=seedListings();renderListings();loadWeather();loadCurrency();loadNews();
setInterval(loadWeather,30*60*1000);setInterval(loadCurrency,60*60*1000);
