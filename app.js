"use strict";
/* مطعم جمرة — عدّل هنا فقط قبل النشر: رقم واتساب المطعم بصيغة دولية من غير + */
const WHATSAPP_NUMBER = "201000000000";

const MENU = [
  {id:1,cat:"مشويات",name:"مشكل جمرة على الفحم",desc:"كباب وكفتة وريش وفراخ مشوية على فحم طبيعي، مع أرز بسمتي وسلطات وعيش بلدي سخن.",price:520,tag:"الأكثر طلبًا"},
  {id:2,cat:"مشويات",name:"ريش ضاني",desc:"ريش ضاني بلدي متبلة بالروزماري والثوم، بتتشوي على طلبك بالدرجة اللي تحبها.",price:460,tag:"توقيع الشيف"},
  {id:3,cat:"مشويات",name:"كباب وكفتة",desc:"نص كيلو كباب وكفتة ضاني، طحينة وسلطة بلدي وبطاطس محمرة.",price:430},
  {id:4,cat:"مشويات",name:"فرخة مشوية كاملة",desc:"فرخة بلدي متبلة 12 ساعة في زبادي وبهاراتنا، مع ثومية وبطاطس.",price:340},
  {id:5,cat:"طواجن",name:"طاجن عكاوي بالبصل",desc:"عكاوي مستوية على نار هادية أربع ساعات مع بصل مكرمل، وبتتقدم بتغلي في الطاجن.",price:390,tag:"يستاهل التجربة"},
  {id:6,cat:"طواجن",name:"فتة لحمة بالخل والثوم",desc:"فتة مصرية على أصولها: عيش محمص وأرز وصلصة خل وثوم وقطع لحمة محمرة.",price:270},
  {id:7,cat:"طواجن",name:"طاجن بامية باللحمة",desc:"بامية بلدي ولحمة موزة في صلصة طماطم بالثوم والكزبرة.",price:290},
  {id:8,cat:"مقبلات",name:"ممبار محشي",desc:"ممبار محشي أرز متبل ومتحمر، مع سلطة خضراء وليمون.",price:170},
  {id:9,cat:"مقبلات",name:"سلطات جمرة",desc:"طحينة وبابا غنوج وسلطة بلدي، مع عيش بلدي طالع من الفرن.",price:75},
  {id:10,cat:"مقبلات",name:"بطاطس بالجبنة",desc:"بطاطس مقرمشة بصوص جبنة شيدر وهالبينو.",price:105},
  {id:11,cat:"حلويات ومشروبات",name:"كنافة نابلسية",desc:"كنافة بالجبنة العكاوي وفستق حلبي، بتتعمل على الطلب.",price:125,tag:"حلو الختام"},
  {id:12,cat:"حلويات ومشروبات",name:"أم علي بالمكسرات",desc:"أم علي باللبن والقشطة البلدي والمكسرات المحمصة.",price:95},
  {id:13,cat:"حلويات ومشروبات",name:"عصير قصب بالليمون",desc:"قصب معصور لحظيًا مع ليمون وزنجبيل.",price:50}
];

const FIRE = {1:35,2:25,3:25,4:45,5:240,6:20,7:180,8:15,9:5,10:12,11:10,12:12,13:3};
const BRANCHES = [
  {id:"zamalek",name:"فرع الزمالك",area:"الزمالك",address:"12 شارع البرازيل، الزمالك",lat:30.0609,lng:31.2194,phone:"+20 100 000 0001",hours:"12 ظهرًا – 1 صباحًا"},
  {id:"heliopolis",name:"فرع مصر الجديدة",area:"مصر الجديدة",address:"45 شارع الحجاز، مصر الجديدة",lat:30.0910,lng:31.3225,phone:"+20 100 000 0002",hours:"12 ظهرًا – 1 صباحًا"},
  {id:"nasr",name:"فرع مدينة نصر",area:"مدينة نصر",address:"8 شارع مصطفى النحاس، مدينة نصر",lat:30.0511,lng:31.3656,phone:"+20 100 000 0003",hours:"12 ظهرًا – 2 صباحًا"},
  {id:"maadi",name:"فرع المعادي",area:"المعادي",address:"21 شارع 9، المعادي",lat:29.9602,lng:31.2569,phone:"+20 100 000 0004",hours:"12 ظهرًا – 1 صباحًا"},
  {id:"newcairo",name:"فرع التجمع الخامس",area:"التجمع الخامس",address:"شارع التسعين، التجمع الخامس",lat:30.0074,lng:31.4913,phone:"+20 100 000 0005",hours:"12 ظهرًا – 2 صباحًا"},
  {id:"october",name:"فرع 6 أكتوبر",area:"6 أكتوبر",address:"المحور المركزي، 6 أكتوبر",lat:29.9765,lng:30.9440,phone:"+20 100 000 0006",hours:"12 ظهرًا – 1 صباحًا"}
];

const $ = id => document.getElementById(id);
const money = n => n.toLocaleString("ar-EG");
let cart = {};
try { cart = JSON.parse(localStorage.getItem("dar-cart") || "{}"); } catch (_) { cart = {}; }
let nearestBranch = null;

function saveCart(){ try { localStorage.setItem("dar-cart", JSON.stringify(cart)); } catch (_) {} }
function cartEntries(){
  return Object.entries(cart)
    .map(([id,qty]) => ({item:MENU.find(i => i.id === Number(id)), qty}))
    .filter(x => x.item && x.qty > 0);
}

/* ---------- المنيو ---------- */
function renderFilters(){
  const cats = ["الكل", ...new Set(MENU.map(i => i.cat))];
  $("filters").replaceChildren(...cats.map((c,idx) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = c; b.setAttribute("role","tab");
    if (idx === 0) b.classList.add("active");
    b.onclick = () => {
      document.querySelectorAll("#filters button").forEach(x => x.classList.remove("active"));
      b.classList.add("active"); renderMenu(c);
    };
    return b;
  }));
}
function renderMenu(cat = "الكل"){
  const items = MENU.filter(i => cat === "الكل" || i.cat === cat);
  $("menuGrid").replaceChildren(...items.map((item, idx) => {
    const card = document.createElement("article"); card.className = "dish";
    card.style.animationDelay = (idx % 8) * 55 + "ms";
    const img = document.createElement("img"); img.className = "dish-img";
    img.src = "images/dish-" + String(item.id).padStart(2, "0") + ".webp";
    img.alt = item.name; img.loading = "lazy"; img.width = 720; img.height = 540;
    const top = document.createElement("div"); top.className = "dish-top";
    const h = document.createElement("h3"); h.textContent = item.name;
    const dots = document.createElement("span"); dots.className = "dots";
    const price = document.createElement("span"); price.className = "price";
    price.textContent = money(item.price) + " ج.م";
    top.append(h, dots, price);
    const p = document.createElement("p"); p.textContent = item.desc;
    const row = document.createElement("div"); row.className = "dish-row";
    const fire = document.createElement("span"); fire.className = "fire-time";
    fire.textContent = "على النار " + FIRE[item.id] + " دقيقة"; row.append(fire);
    if (item.tag) {
      const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = item.tag;
      row.append(tag);
    }
    const add = document.createElement("button");
    add.type = "button"; add.className = "add-btn"; add.textContent = "ضيف لطلبك";
    add.setAttribute("aria-label", "ضيف " + item.name + " لطلبك");
    add.onclick = () => {
      cart[item.id] = Math.min(20, (cart[item.id] || 0) + 1); saveCart(); renderCart();
      flyToCart(img); showToast("اتضاف " + item.name + " لطلبك");
      add.classList.add("added"); add.textContent = "اتضاف ✓";
      setTimeout(() => { add.classList.remove("added"); add.textContent = "ضيف لطلبك"; }, 1100);
    };
    row.append(add);
    card.append(img, top, p, row);
    return card;
  }));
}

/* ---------- السلة ---------- */
function renderCart(){
  const entries = cartEntries();
  const count = entries.reduce((s,x) => s + x.qty, 0);
  $("cartCount").textContent = count;
  $("cartCountMobile").textContent = count;
  $("total").textContent = money(entries.reduce((s,x) => s + x.item.price * x.qty, 0));
  $("panelBranch").textContent = nearestBranch
    ? "طلبك هيتحضر في: " + nearestBranch.name
    : "الفرع: هنحدده حسب موقعك";
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.textContent = "طلبك فاضي لسه. اختار حاجة من المنيو وهتلاقيها هنا.";
    $("cartLines").replaceChildren(empty);
    return;
  }
  $("cartLines").replaceChildren(...entries.map(({item,qty}) => {
    const line = document.createElement("div"); line.className = "cart-line";
    const label = document.createElement("span");
    label.textContent = item.name + " — " + money(item.price * qty) + " ج.م";
    const controls = document.createElement("span"); controls.className = "qty";
    const minus = document.createElement("button"); minus.type = "button"; minus.textContent = "−";
    minus.setAttribute("aria-label","تقليل كمية " + item.name);
    minus.onclick = () => { cart[item.id] = qty - 1; if (cart[item.id] <= 0) delete cart[item.id]; saveCart(); renderCart(); };
    const q = document.createElement("b"); q.textContent = qty;
    const plus = document.createElement("button"); plus.type = "button"; plus.textContent = "+";
    plus.setAttribute("aria-label","زيادة كمية " + item.name);
    plus.onclick = () => { cart[item.id] = Math.min(20, qty + 1); saveCart(); renderCart(); };
    controls.append(minus, q, plus);
    line.append(label, controls);
    return line;
  }));
}
function openCart(){ $("drawer").classList.add("open"); $("drawer").setAttribute("aria-hidden","false"); }
function closeCart(){ $("drawer").classList.remove("open"); $("drawer").setAttribute("aria-hidden","true"); }
$("cartBtn").onclick = openCart;
$("cartBtnMobile").onclick = openCart;
$("closeCart").onclick = closeCart;
$("drawer").addEventListener("click", e => { if (e.target.id === "drawer") closeCart(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

function validPhone(v){ return /^01[0125][0-9]{8}$/.test(v); }
function setMsg(el, text, ok){
  el.textContent = text;
  el.className = "form-msg " + (ok ? "ok" : "err");
}
$("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("orderMsg");
  const entries = cartEntries();
  const name = $("oName").value.trim(), phone = $("oPhone").value.trim();
  const address = $("oAddress").value.trim(), notes = $("oNotes").value.trim();
  if (!entries.length) return setMsg(msg, "ضيف صنف واحد على الأقل من المنيو.", false);
  if (name.length < 2) return setMsg(msg, "اكتب اسمك عشان نعرف نناديك.", false);
  if (!validPhone(phone)) return setMsg(msg, "اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ01.", false);
  if (address.length < 8) return setMsg(msg, "اكتب عنوان توصيل واضح: المنطقة والشارع ورقم العمارة.", false);
  const total = entries.reduce((s,x) => s + x.item.price * x.qty, 0);
  const lines = ["طلب جديد من موقع جمرة", ""];
  if (nearestBranch) lines.push("الفرع الأقرب: " + nearestBranch.name, "");
  entries.forEach(x => lines.push("- " + x.item.name + " × " + x.qty + " = " + x.item.price * x.qty + " ج.م"));
  lines.push("", "الإجمالي: " + total + " ج.م", "الاسم: " + name, "الموبايل: " + phone, "العنوان: " + address);
  if (notes) lines.push("ملاحظات: " + notes);
  setMsg(msg, "تمام، هنفتح واتساب عشان تبعت الطلب للفرع.", true);
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener,noreferrer");
});

/* ---------- أقرب فرع ---------- */
function distanceKm(aLat,aLng,bLat,bLng){
  const R = 6371, rad = d => d * Math.PI / 180;
  const dLat = rad(bLat - aLat), dLng = rad(bLng - aLng);
  const h = Math.sin(dLat/2)**2 + Math.cos(rad(aLat)) * Math.cos(rad(bLat)) * Math.sin(dLng/2)**2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function renderBranches(sorted){
  $("branchGrid").replaceChildren(...sorted.map((b,idx) => {
    const card = document.createElement("article");
    card.className = "branch" + (idx === 0 && b.dist != null ? " nearest" : "");
    if (idx === 0 && b.dist != null) {
      const badge = document.createElement("span"); badge.className = "badge";
      badge.textContent = "الأقرب ليك"; card.append(badge);
    }
    const h = document.createElement("h3"); h.textContent = b.name;
    const addr = document.createElement("p"); addr.textContent = b.address;
    const hours = document.createElement("p"); hours.textContent = "يوميًا " + b.hours + " · " + b.phone;
    card.append(h, addr, hours);
    if (b.dist != null) {
      const d = document.createElement("p"); d.className = "dist";
      d.textContent = "يبعد عنك حوالي " + b.dist.toFixed(1) + " كم" +
        " · توصيل تقريبي " + Math.max(20, Math.round(18 + b.dist * 4)) + " دقيقة";
      card.append(d);
    }
    const links = document.createElement("div"); links.className = "links";
    const dir = document.createElement("a");
    dir.href = "https://www.google.com/maps/dir/?api=1&destination=" + b.lat + "," + b.lng;
    dir.target = "_blank"; dir.rel = "noopener noreferrer"; dir.textContent = "الاتجاهات ↗";
    const call = document.createElement("a");
    call.href = "tel:" + b.phone.replace(/\s/g,""); call.textContent = "اتصل بالفرع";
    links.append(dir, call);
    card.append(links);
    return card;
  }));
}
function applyLocation(lat, lng, sourceLabel){
  const sorted = BRANCHES
    .map(b => ({...b, dist: distanceKm(lat, lng, b.lat, b.lng)}))
    .sort((a,b) => a.dist - b.dist);
  nearestBranch = sorted[0];
  renderBranches(sorted);
  renderCart();
  const text = "أقرب فرع ليك هو " + nearestBranch.name + "، على بعد حوالي " +
    nearestBranch.dist.toFixed(1) + " كم" + (sourceLabel ? " (" + sourceLabel + ")" : "") + ".";
  $("branchStatus").textContent = text;
  $("nearestLine").textContent = text;
}
function locate(){
  if (!("geolocation" in navigator)) {
    $("branchStatus").textContent = "متصفحك مش بيدعم تحديد الموقع. اختار منطقتك من القائمة وهنرتب الفروع.";
    return;
  }
  $("branchStatus").textContent = "بنجيب موقعك… اسمح للمتصفح بتحديد الموقع.";
  navigator.geolocation.getCurrentPosition(
    pos => applyLocation(pos.coords.latitude, pos.coords.longitude, "من موقعك الحالي"),
    () => {
      $("branchStatus").textContent = "ما قدرناش نحدد موقعك. اختار منطقتك من القائمة وهنقولك أقرب فرع على طول.";
      $("nearestLine").textContent = "اختار منطقتك من قسم الفروع وهنقولك أقرب فرع.";
    },
    {enableHighAccuracy:false, timeout:10000, maximumAge:300000}
  );
}
$("locateBtn").onclick = () => { locate(); document.getElementById("branches").scrollIntoView({behavior:"smooth"}); };
$("locateBtn2").onclick = locate;

/* اختيار منطقة يدويًا كبديل */
const AREAS = [
  {name:"وسط البلد",lat:30.0444,lng:31.2357},{name:"الزمالك",lat:30.0609,lng:31.2194},
  {name:"المهندسين والدقي",lat:30.0588,lng:31.2001},{name:"مصر الجديدة",lat:30.0910,lng:31.3225},
  {name:"مدينة نصر",lat:30.0511,lng:31.3656},{name:"المعادي",lat:29.9602,lng:31.2569},
  {name:"التجمع الخامس",lat:30.0074,lng:31.4913},{name:"6 أكتوبر والشيخ زايد",lat:29.9765,lng:30.9440},
  {name:"الجيزة والهرم",lat:30.0131,lng:31.2089},{name:"شبرا",lat:30.1118,lng:31.2456}
];
AREAS.forEach(a => {
  const o = document.createElement("option");
  o.value = a.name; o.textContent = a.name; $("areaSelect").append(o);
});
$("areaSelect").onchange = e => {
  const area = AREAS.find(a => a.name === e.target.value);
  if (area) applyLocation(area.lat, area.lng, "من منطقة " + area.name);
};

/* ---------- الحجز ---------- */
BRANCHES.forEach(b => {
  const o = document.createElement("option");
  o.value = b.name; o.textContent = b.name; $("rBranch").append(o);
});
$("reserveForm").addEventListener("submit", e => {
  e.preventDefault();
  const msg = $("reserveMsg");
  const name = $("rName").value.trim(), phone = $("rPhone").value.trim();
  const branch = $("rBranch").value, guests = $("rGuests").value;
  const date = $("rDate").value, time = $("rTime").value;
  if (name.length < 2) return setMsg(msg, "اكتب اسمك.", false);
  if (!validPhone(phone)) return setMsg(msg, "اكتب رقم موبايل مصري صحيح من 11 رقم.", false);
  if (!date || !time) return setMsg(msg, "اختار اليوم والساعة.", false);
  const text = ["حجز طاولة في جمرة", "الاسم: " + name, "الموبايل: " + phone,
    "الفرع: " + branch, "عدد الأفراد: " + guests, "اليوم: " + date, "الساعة: " + time].join("\n");
  setMsg(msg, "تمام، هنفتح واتساب لتأكيد الحجز مع الفرع.", true);
  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener,noreferrer");
});

/* ---------- تطبيق الموبايل (PWA) ---------- */
let installPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); installPrompt = e; $("installBtn").hidden = false;
});
$("installBtn").onclick = async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null; $("installBtn").hidden = true;
};
if ("serviceWorker" in navigator) {
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return; reloading = true; window.location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then(reg => reg.update()).catch(() => {});
  });
}

/* ---------- تشغيل ---------- */
$("year").textContent = new Date().getFullYear();
renderFilters(); renderMenu(); renderBranches(BRANCHES.map(b => ({...b, dist:null}))); renderCart();
locate(); /* تحديد الموقع مباشرة عند فتح الموقع */

/* ---------- أنيميشن: طيران الصورة للعربة + تنبيه + ظهور عند التمرير ---------- */
function flyToCart(img){
  const cartBtn = $("cartBtn");
  if (!img || !cartBtn || matchMedia("(prefers-reduced-motion: reduce)").matches) { popCart(); return; }
  const a = img.getBoundingClientRect(), b = cartBtn.getBoundingClientRect();
  const ghost = img.cloneNode(); ghost.className = "fly-img";
  Object.assign(ghost.style, {left:a.left+"px", top:a.top+"px", width:a.width+"px", height:a.height+"px"});
  document.body.append(ghost);
  const dx = b.left + b.width/2 - (a.left + a.width/2), dy = b.top + b.height/2 - (a.top + a.height/2);
  ghost.animate([
    {transform:"translate(0,0) scale(1)", opacity:1, borderRadius:"16px"},
    {transform:`translate(${dx*.55}px,${dy*.72 - 70}px) scale(.42) rotate(-4deg)`, opacity:.95, offset:.62},
    {transform:`translate(${dx}px,${dy}px) scale(.07) rotate(6deg)`, opacity:.25, borderRadius:"50%"}
  ], {duration:780, easing:"cubic-bezier(.3,.7,.3,1)"}).onfinish = () => { ghost.remove(); popCart(); };
}
function popCart(){ const c = $("cartBtn"); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
let toastTimer;
function showToast(msg){
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.append(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1900);
}
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
}), {threshold:.12});
document.querySelectorAll(".section-head,.hero-copy,.hero-art,.story-art,.quote,.reserve > div,.filters")
  .forEach(el => { el.classList.add("reveal"); revealIO.observe(el); });

/* ---------- الطبلية على قدّكم ---------- */
const TRAYS = {
  2:{note:"عشا خفيف لاتنين: كباب وكفتة وسلطات وكنافة تتقسم.",items:[[3,1],[9,1],[11,1]]},
  4:{note:"طبلية العيلة: مشكل جمرة وفتة وسلطات وأم علي في النص.",items:[[1,1],[6,1],[9,1],[12,1]]},
  6:{note:"لمة كبيرة: مشكلين وطاجن عكاوي وسلطات وكنافة للكل.",items:[[1,2],[5,1],[9,2],[11,2]]}
};
function renderTray(n){
  const tray = TRAYS[n]; if (!tray) return;
  const rows = tray.items.map(([id,qty]) => ({item:MENU.find(i=>i.id===id), qty}));
  const total = rows.reduce((s,r)=>s+r.item.price*r.qty,0);
  const card = $("trayCard"); card.replaceChildren();
  const h = document.createElement("h3"); h.textContent = "طبلية " + n + " أفراد";
  const note = document.createElement("p"); note.className="tray-note"; note.textContent = tray.note;
  const ul = document.createElement("ul"); ul.className="tray-items";
  rows.forEach(r=>{ const li=document.createElement("li");
    li.textContent = (r.qty>1 ? r.qty+"× " : "") + r.item.name; ul.append(li); });
  const price = document.createElement("p"); price.className="tray-price";
  price.textContent = money(total) + " ج.م · يعني " + money(Math.round(total/n)) + " ج.م للفرد";
  const add = document.createElement("button"); add.type="button"; add.className="btn solid big full";
  add.textContent = "ضيف الطبلية كلها لطلبي";
  add.onclick = () => { rows.forEach(r=>{ cart[r.item.id]=Math.min(20,(cart[r.item.id]||0)+r.qty); });
    saveCart(); renderCart(); popCart(); showToast("طبلية " + n + " أفراد اتضافت لطلبك"); };
  card.append(h,note,ul,price,add);
}
document.querySelectorAll(".tray-btn").forEach(btn=>{
  btn.onclick=()=>{ document.querySelectorAll(".tray-btn").forEach(x=>x.classList.toggle("active",x===btn));
    renderTray(Number(btn.dataset.n)); };
});
renderTray(4);

/* ---------- وقت النار + مزاجك + حالة الجمرة ---------- */
const MOODS = {
  hungry:{id:1,why:"جعان على الآخر؟ ما تلفش. مشكل جمرة فيه كباب وكفتة وريش وفراخ، وبيشبع راجل جاي من الشغل من غير فطار."},
  family:{id:1,why:"لمة عيلة يعني طبلية، مش أطباق منفصلة. ابدأ بالمشكل، ولو انتوا أربعة أو ستة انزل لقسم الطبلية تحت وسيب الحساب علينا."},
  light:{id:9,why:"خفيف؟ سلطات جمرة بعيش طالع من الفرن، ومعاها عصير قصب بالليمون من المنيو. شبع من غير تقل."},
  sweet:{id:11,why:"نفسك في حلو؟ الكنافة النابلسية بتتعمل على الطلب وجبنتها بتشد. دي مش كنافة قاعدة في فاترينة من الصبح."}
};
function renderMood(key){
  const mood = MOODS[key]; if (!mood) return;
  const item = MENU.find(i=>i.id===mood.id);
  const card = $("moodCard"); card.replaceChildren();
  const img = document.createElement("img");
  img.src = "images/dish-" + String(item.id).padStart(2,"0") + ".webp";
  img.alt = item.name; img.width = 720; img.height = 540;
  const box = document.createElement("div");
  const h = document.createElement("h3"); h.textContent = item.name + " · " + money(item.price) + " ج.م";
  const p = document.createElement("p"); p.textContent = mood.why;
  const add = document.createElement("button"); add.type="button"; add.className="btn solid";
  add.textContent = "ضيفه لطلبي";
  add.onclick = () => { cart[item.id]=Math.min(20,(cart[item.id]||0)+1); saveCart(); renderCart();
    flyToCart(img); showToast("اتضاف " + item.name + " لطلبك"); };
  box.append(h,p,add); card.append(img,box);
}
document.querySelectorAll(".mood-btn").forEach(btn=>{
  btn.onclick=()=>{ document.querySelectorAll(".mood-btn").forEach(x=>x.classList.toggle("active",x===btn));
    renderMood(btn.dataset.mood); };
});
(function emberStatus(){
  const badge = $("emberBadge"); if (!badge) return;
  const hour = Number(new Intl.DateTimeFormat("en-GB",{hour:"numeric",hour12:false,timeZone:"Africa/Cairo"}).format(new Date()));
  badge.textContent = hour < 11 ? "بنولّع الجمرة دلوقتي، أول طلب 12 الضهر"
    : hour < 16 ? "الجمرة في عزّها دلوقتي"
    : hour < 23 ? "ليلة الشوي شغالة، الجمرة مولعة"
    : "آخر جمرة في الليلة، اطلب قبل ما نطفي";
})();
