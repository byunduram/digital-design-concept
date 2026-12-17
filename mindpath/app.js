// 心旅 MindPath — 화면 전환과 동작 (화면 그림은 screens.js, 학생 피그마 원본)
const NS = "http://www.w3.org/2000/svg";
const $ = (s, r = document) => r.querySelector(s);
const phone = $("#phone");
const NAMES = {
  login: ["시작", "Welcome"], checkin: ["감정 체크", "Mood"], quiz: ["감정 테스트", "Quick check-in"], result: ["테스트 결과", "Emotion result"],
  routes: ["장소 추천", "Recommend"], corner: ["장소 상세", "Corner details"], guide: ["걷기 안내", "Gentle guide"], moss: ["Moss와 쉬기", "With Moss"],
  sound: ["소리 기록", "Sound journal"], recdone: ["녹음 완료", "Recording complete"], memory: ["걷기 기억", "Walk memories"], review: ["걷기 회고", "After the walk"],
  profile: ["내 프로필", "My profile"], saved: ["저장한 장소", "Saved places"], seaside: ["바닷가 쉼터", "Seaside rest"]
};

// 화면 넣기
for (const n in SVG) {
  const d = document.createElement("div");
  d.className = "scr"; d.id = "s-" + n; d.hidden = true; d.innerHTML = SVG[n];
  phone.appendChild(d);
}
const scr = n => $("#s-" + n);
const svgOf = n => $("#s-" + n + " svg");
const G = (n, name) => $(`#s-${n} [data-n="${CSS.escape(name)}"]`);
const R = (n, x, y) => [...scr(n).querySelectorAll("rect")].find(r => +(r.getAttribute("x") || 0) === x && +(r.getAttribute("y") || 0) === y);
const textAfter = el => { let t = el.nextElementSibling; while (t && t.tagName !== "text") t = t.nextElementSibling; return t; };
const setText = (el, s) => { const t = el && (el.querySelector("tspan") || el); if (t) t.textContent = s; };

// 누르는 자리
function hot(n, [x, y, w, h], fn, label, cls) {
  const r = document.createElementNS(NS, "rect");
  Object.entries({ x, y, width: w, height: h, rx: Math.min(h / 2, 24), class: "hot" + (cls ? " " + cls : ""), tabindex: 0, role: "button", "aria-label": label || "" })
    .forEach(([k, v]) => r.setAttribute(k, v));
  r.addEventListener("click", e => { e.stopPropagation(); fn(e); });
  r.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); } });
  svgOf(n).appendChild(r);
  return r;
}
const go = n => () => { location.hash = n; };

// 알림
let tt;
function toast(s) {
  const t = $("#toast"); t.textContent = s; t.hidden = false;
  phone.appendChild(t); clearTimeout(tt); tt = setTimeout(() => (t.hidden = true), 1800);
}
async function share() {
  const url = location.href.split("#")[0];
  try { if (navigator.share) { await navigator.share({ title: "MindPath", url }); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(url); toast("Link copied"); } catch (e) { toast(url); }
}

// 하나만 고르는 칩
function chips(n, pos, on, off, init) {
  const items = pos.map(([x, y]) => { const r = R(n, x, y); return { r, t: textAfter(r) }; });
  const pick = i => items.forEach((it, j) => {
    it.r.setAttribute("fill", j === i ? on[0] : off[0]);
    if (it.t) it.t.setAttribute("fill", j === i ? on[1] : off[1]);
  });
  items.forEach((it, i) => {
    const b = it.r;
    hot(n, [+b.getAttribute("x"), +b.getAttribute("y"), +b.getAttribute("width"), +b.getAttribute("height")], () => pick(i), it.t ? it.t.textContent.trim() : "");
  });
  if (init != null) pick(init);
  return pick;
}

// 끌어서 움직이는 막대
function slider(n, { x0, x1, cy, thumb, fill, label }) {
  const svg = svgOf(n);
  const set = x => {
    x = Math.max(x0, Math.min(x1, x));
    thumb.setAttribute("cx", x);
    if (fill) fill.setAttribute("width", Math.max(6, x - x0));
  };
  const h = hot(n, [x0 - 14, cy - 22, x1 - x0 + 28, 44], () => {}, label, "drag");
  h.setAttribute("role", "slider");
  const toX = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()).x; };
  let down = false;
  h.addEventListener("pointerdown", e => { down = true; h.setPointerCapture(e.pointerId); set(toX(e)); });
  h.addEventListener("pointermove", e => down && set(toX(e)));
  h.addEventListener("pointerup", () => (down = false));
  h.addEventListener("keydown", e => {
    const cx = +thumb.getAttribute("cx"), st = (x1 - x0) / 10;
    if (e.key === "ArrowRight") set(cx + st); if (e.key === "ArrowLeft") set(cx - st);
  });
}

// 아래 메뉴: Home=프로필, Mood=감정 체크, Companion=Moss, Recommend=추천, Review=기억
function nav(n, y, h, xs) {
  const to = { Home: "profile", Mood: "checkin", Companion: "moss", Recommend: "routes", Review: "memory" };
  xs.forEach(([name, x, w]) => hot(n, [x, y, w, h], name === "Share" ? share : go(to[name]), name));
}

// 하트(채움 ↔ 빈 하트)
function heart(n, el, box) {
  let on = false;
  const paths = [...el.querySelectorAll("path")].concat(el.tagName === "path" ? [el] : []);
  const base = paths.map(p => p.getAttribute("fill"));
  hot(n, box, () => {
    on = !on;
    paths.forEach((p, i) => { p.setAttribute("fill", on ? "#D2553F" : base[i]); });
    toast(on ? "Saved to your places" : "Removed from saved places");
  }, "Favorite");
}

/* ---------- 화면별 동작 ---------- */
// 시작
hot("login", [235, 20, 128, 32], go("checkin"), "Skip Sign-Up");
chips("login", [[54, 357], [143, 357], [256, 357]], ["black", "white"], ["white", "#0D4354"], 1);
hot("login", [60, 677, 276, 64], () => { toast("Signed in as Guest"); location.hash = "checkin"; }, "Sign-up");
hot("login", [60, 765, 276, 56], go("quiz"), "Start Emotion Test");

// 감정 체크(Mood)
hot("checkin", [113, 20, 73, 36], () => toast("Rain · Soft is playing"), "Music");
hot("checkin", [117, 147, 329, 168], go("moss"), "Moss");
[[428, "Ellipse 1", "Happy"], [478, "Ellipse 2", "Energy"], [528, "Ellipse 3", "Walk"]].forEach(([cy, c, l]) =>
  slider("checkin", { x0: 168, x1: 438, cy, thumb: G("checkin", c), label: l }));
hot("checkin", [116, 708, 152, 48], go("quiz"), "Emotion Check-in");
hot("checkin", [285, 708, 152, 48], go("routes"), "Quick Departure");
nav("checkin", 780, 54, [["Home", 110, 79], ["Mood", 189, 56], ["Companion", 245, 75], ["Review", 320, 75], ["Share", 400, 46]]);

// 감정 테스트
hot("quiz", [24, 24, 104, 40], go("login"), "Back");
const qA = chips("quiz", [[40, 308], [147, 308], [254, 308]], ["#0D4354", "white"], ["#ECE9DB", "#0D4354"]);
const qB = chips("quiz", [[40, 620], [134, 620], [269, 620]], ["#0D4354", "white"], ["#ECE9DB", "#0D4354"]);
slider("quiz", { x0: 44, x1: 349, cy: 468, thumb: G("quiz", "Energy thumb"), fill: G("quiz", "Current value"), label: "Energy" });
hot("quiz", [24, 752, 345, 56], go("result"), "See my result");

// 결과
hot("result", [16, 16, 104, 40], go("quiz"), "Back");
hot("result", [24, 432, 345, 232], go("corner"), "Lantern & Leaf Bookshop");
hot("result", [120, 684, 153, 36], () => { qA(1); qB(1); location.hash = "quiz"; }, "Retake the test");
hot("result", [24, 752, 345, 56], go("corner"), "View route details");

// 추천
hot("routes", [22, 18, 108, 28], () => toast("Rain · Soft is playing"), "Rain · Soft");
hot("routes", [286, 87, 75, 36], () => toast("Filters: quiet · nearby · open now"), "Filter");
hot("routes", [8, 183, 128, 128], go("guide"), "Quiet Drift");
hot("routes", [33, 322, 310, 210], go("corner"), "Lantern & Leaf Bookshop");
{
  const b = R("routes", 33, 590);
  let on = false;
  hot("routes", [33, 590, 94.2, 32], () => {
    on = !on; b.setAttribute("fill", on ? "#FFD9CC" : "#F6EFE7");
    b.parentNode.querySelectorAll("path").forEach(p => p.setAttribute("fill", on ? "#D2553F" : "#5A3512"));
    toast(on ? "Saved to your places" : "Removed from saved places");
  }, "Favorite");
}
hot("routes", [238.47, 590, 104.53, 32], go("corner"), "Route Details");
nav("routes", 767, 54, [["Home", 25, 70], ["Mood", 95, 76], ["Recommend", 176, 68], ["Review", 244, 62], ["Share", 306, 55]]);

// 장소 상세
hot("corner", [43, 50, 83.4, 36.7], go("routes"), "Route");
hot("corner", [26, 773, 345, 56], go("guide"), "Start walk");

// 걷기 안내: 지점이 차례로 켜짐
hot("guide", [15, 26, 149, 48], go("corner"), "Route details");
hot("guide", [24, 523, 154, 62], go("moss"), "I've Arrived");
hot("guide", [196, 523, 154, 62], go("moss"), "Stop Enjoy");
nav("guide", 771, 64, [["Home", 24, 66], ["Mood", 90, 65], ["Companion", 155, 90], ["Review", 247, 64], ["Share", 311, 58]]);
const way = ["", "_2", "_3"].map(s => [G("guide", "Waypoint" + s), G("guide", "Waypoint label" + s)]);
let wayT;
function walk() {
  clearInterval(wayT); let i = 0;
  const show = () => way.forEach(([c, l], j) => { c.setAttribute("fill", j <= i ? "#FFCE82" : "#7C9FA0"); l.setAttribute("fill", j <= i ? "#FFE0A4" : "#D1E3DF"); });
  show(); wayT = setInterval(() => { i = (i + 1) % 3; show(); }, 2200);
}

// Moss: 4·7·8 호흡
hot("moss", [205, 509, 145.2, 45.5], go("routes"), "Look around");
hot("moss", [24, 770, 345, 56], go("sound"), "Keep a memory");
const steps = [[41, "4 s", 4], [150, "7 s", 7], [259, "8 s", 8]].map(([x, lab, s]) => { const r = R("moss", x, 601); return { r, t: textAfter(r), lab, s, sub: textAfter(textAfter(r)) }; });
const rings = ["Warm halo", "Breathing ring / outer", "Breathing ring / mid", "Nest"].map(k => G("moss", k));
rings.forEach(r => r && r.classList.add("breath"));
const bLab = textAfter(R("moss", 31, 509));
let bT = null;
function stopBreath() {
  clearTimeout(bT); bT = null; setText(bLab, "Breathe with Moss");
  steps.forEach((s, i) => { s.r.setAttribute("fill", i ? "#E1EDDC" : "#FFE398"); setText(s.t, s.lab); [s.t, s.sub].forEach(e => e && e.setAttribute("fill", i ? "#486356" : "#123F34")); });
  rings.forEach(r => r && (r.style.transform = ""));
}
function breathe() {
  if (bT) return stopBreath();
  setText(bLab, "Stop breathing");
  let k = 0, left = steps[0].s;
  const tick = () => {
    steps.forEach((s, i) => { s.r.setAttribute("fill", i === k ? "#FFE398" : "#E1EDDC"); [s.t, s.sub].forEach(e => e && e.setAttribute("fill", i === k ? "#123F34" : "#486356")); setText(s.t, i === k ? left + " s" : s.lab); });
    rings.forEach(r => { if (!r) return; r.style.transitionDuration = steps[k].s + "s"; r.style.transform = k === 0 ? "scale(1.12)" : k === 1 ? "scale(1.12)" : "scale(1)"; });
    left--;
    if (left < 0) { k = (k + 1) % 3; left = steps[k].s; }
    bT = setTimeout(tick, 1000);
  };
  tick();
}
hot("moss", [31, 509, 145.2, 45.5], breathe, "Breathe with Moss");

// 소리 기록: 10초 녹음
hot("sound", [17, 26, 136, 48], go("moss"), "Companion");
hot("sound", [20, 473, 345, 64], go("seaside"), "Beyond the café");
hot("sound", [20, 570, 345, 64], go("corner"), "Between the shelves");
chips("sound", [[19, 650], [136.667, 650], [254.333, 650]], ["#0D4354", "white"], ["#E9E3D5", "#0D4354"]);
const timer = G("sound", "Timer");
let rT = null;
function stopRec() { clearInterval(rT); rT = null; setText(timer, "00:00"); setText(G("sound", "Action"), "Record 10 seconds"); }
hot("sound", [20, 769, 345, 56], () => {
  if (rT) return stopRec();
  let s = 0; setText(G("sound", "Action"), "Recording… tap to stop");
  rT = setInterval(() => { s++; setText(timer, "00:" + String(s).padStart(2, "0")); if (s >= 10) { stopRec(); location.hash = "recdone"; } }, 1000);
}, "Record 10 seconds");

// 녹음 완료: 다시 듣기
hot("recdone", [24, 64, 104, 40], go("sound"), "Back");
chips("recdone", [[24, 600], [141.667, 600], [259.333, 600]], ["#0D4354", "white"], ["#E9E3D5", "#0D4354"]);
hot("recdone", [130, 684, 133, 36], go("sound"), "Record again");
hot("recdone", [24, 752, 345, 56], () => { toast("Saved to memories"); location.hash = "memory"; }, "Save to memories");
const wave = [...scr("recdone").querySelectorAll('[data-n^="Waveform sample"]')], dur = G("recdone", "Recorded duration");
let pT = null;
function stopPlay() { clearInterval(pT); pT = null; wave.forEach(w => w.setAttribute("fill", "#E5F0DC")); setText(dur, "00:10"); }
hot("recdone", [293, 230, 56, 56], () => {
  if (pT) return stopPlay();
  let f = 0; const all = 100;
  pT = setInterval(() => {
    f++; const done = Math.round(wave.length * f / all);
    wave.forEach((w, i) => w.setAttribute("fill", i < done ? "#FFE08D" : "#E5F0DC"));
    setText(dur, "00:" + String(Math.floor(f / 10)).padStart(2, "0"));
    if (f >= all) setTimeout(stopPlay, 400), clearInterval(pT);
  }, 100);
}, "Play recording");

// 기억
hot("memory", [25, 174, 345, 345], go("review"), "Lantern & Leaf postcard");
hot("memory", [242, 190, 112, 48], go("review"), "Field notes");
hot("memory", [320, 26, 50, 44], go("profile"), "Menu");
nav("memory", 769, 54, [["Home", 25, 70], ["Mood", 104, 56], ["Recommend", 170, 70], ["Review", 244, 62], ["Share", 306, 55]]);

// 걷고 난 뒤: 저장 안 하고 나가면 확인
const rv = scr("review");
hot("review", [24, 36, 120, 40], () => rv.classList.add("dlg"), "My walk");
hot("review", [333, 42, 40, 40], () => toast("Your notes stay on this device"), "Journal");
hot("review", [42, 772, 345, 56], () => { toast("Reflection saved"); location.hash = "memory"; }, "Save reflection");
hot("review", [18, 7, 393, 852], () => rv.classList.remove("dlg"), "Close", "dlgonly");
hot("review", [74, 494, 112, 48], () => { rv.classList.remove("dlg"); location.hash = "memory"; }, "Discard", "dlgonly");
hot("review", [194, 494, 161, 48], () => rv.classList.remove("dlg"), "Keep writing", "dlgonly");

// 프로필
hot("profile", [25, 125, 332, 116], go("login"), "Guest · Sign in");
hot("profile", [25, 264, 329, 124], go("saved"), "Walk with Moss");
hot("profile", [318, 33, 41, 41], () => toast("Settings"), "Settings");
hot("profile", [24, 450, 345, 50], () => toast("Soundscape: Rain"), "Soundscapes");
{
  let on = true; const t = G("profile", "On");
  hot("profile", [24, 505, 345, 50], () => { on = !on; setText(t, on ? "On" : "Off"); toast("Gentle haptics " + (on ? "on" : "off")); }, "Gentle haptics");
}
hot("profile", [24, 560, 345, 48], () => toast("Your walks stay private"), "Privacy");
nav("profile", 766, 64, [["Home", 20, 66], ["Mood", 86, 64], ["Companion", 150, 90], ["Review", 240, 66], ["Share", 306, 59]]);

// 저장한 장소
hot("saved", [14, 37, 120, 40], go("profile"), "Profile");
hot("saved", [323, 36, 40, 40], () => toast("Sort: nearest first"), "Sort");
hot("saved", [18, 173, 300, 128], go("corner"), "Lantern & Leaf");
hot("saved", [18, 328, 300, 128], go("routes"), "Harbor Lane");
hot("saved", [18, 489, 300, 128], go("seaside"), "Seaside Mist");
[["heart", 173], ["heart_3", 328], ["heart_5", 489]].forEach(([h, y]) => heart("saved", G("saved", h), [318, y, 45, 52]));
{
  const fb = G("saved", "Feedback / Undo removal"); let u;
  u = hot("saved", [283, 680, 72, 40], () => { fb.classList.add("gone"); u.classList.add("gone"); toast("Seaside Mist Espresso is back"); }, "Undo");
}
nav("saved", 762, 64, [["Home", 26, 66], ["Mood", 92, 64], ["Companion", 156, 90], ["Review", 246, 66], ["Share", 312, 59]]);

// 바닷가 쉼터
hot("seaside", [36, 39, 139, 49], go("saved"), "My preferences");
heart("seaside", G("seaside", "Vector"), [309, 39, 44, 44]);
hot("seaside", [31, 698, 327, 56], go("sound"), "Explore this place");
hot("seaside", [33, 765, 323, 60], go("guide"), "Start this walk");

/* ---------- 화면 전환 ---------- */
const order = Object.keys(NAMES);
const list = $("#list");
order.forEach((n, i) => {
  const li = document.createElement("li"), b = document.createElement("button");
  b.innerHTML = `<span class="n">${String(i + 1).padStart(2, "0")}</span>${NAMES[n][0]}<small>${NAMES[n][1]}</small>`;
  b.onclick = () => { location.hash = n; };
  b.dataset.s = n; li.appendChild(b); list.appendChild(li);
});
$("#showHot").addEventListener("change", e => phone.classList.toggle("showhot", e.target.checked));

let cur = null;
function show() {
  let n = location.hash.slice(1);
  if (!SVG[n]) n = "login";
  if (cur === n) return;
  if (cur === "moss") stopBreath();
  if (cur === "sound") stopRec();
  if (cur === "recdone") stopPlay();
  if (cur === "guide") clearInterval(wayT);
  if (cur) scr(cur).hidden = true;
  rv.classList.remove("dlg");
  scr(n).hidden = false; cur = n;
  const bg = scr(n).querySelector("svg rect"); phone.style.background = (bg && bg.getAttribute("fill")) || "";
  if (n === "guide") walk();
  list.querySelectorAll("button").forEach(b => b.toggleAttribute("aria-current", b.dataset.s === n));
  document.title = "心旅 MindPath · " + NAMES[n][1];
}
addEventListener("hashchange", show);
show();
