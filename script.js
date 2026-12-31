"use strict";
// Klíč z web3forms.com. Poptávky chodí na e-mail, pro který jste si ho vytvořili.
const KLIC = "SEM KLIC";

const $ = (i) => document.getElementById(i),
  all = (q) => [...document.querySelectorAll(q)];
const mush = '<svg viewBox="0 0 40 38"><use href="#mh"/></svg>';
// děda
const lines = [
  "Na svatbě tančím celou noc. Na jedné noze, víc jich nemám.",
  "Kdo tvrdí, že tomu rozumí houby, ten mluví s odborníkem.",
  "Po dešti rostu já, po výplatě fronta u výčepu.",
  "Schoval jsem na stránce pět hřibů. Najdete je?",
  "Jsem jedlý, ale prosím nezkoušejte to.",
  "V lese je klid. Tady je pivo. Rozhodl jsem se rychle.",
  "Tchyně v klobouku? Já ho nesundal šedesát let.",
];
let li = 0,
  ct;
const cheer = () => {
  const d = $("ded");
  d.classList.remove("cheer");
  void d.offsetWidth;
  d.classList.add("cheer");
  clearTimeout(ct);
  ct = setTimeout(() => d.classList.remove("cheer"), 900);
};
$("ded").onclick = () => {
  $("bub").textContent = lines[li++ % lines.length];
  cheer();
};
addEventListener(
  "pointermove",
  (e) => {
    const b = $("ded").getBoundingClientRect(),
      x = e.clientX - b.left - b.width / 2,
      y = e.clientY - b.top - b.height * 0.45,
      l = Math.hypot(x, y) || 1;
    $("deda")
      .querySelector(".pup")
      .setAttribute("transform", `translate(${(x / l) * 5} ${(y / l) * 5})`);
  },
  { passive: true },
);
// hřiby
let tt,
  found = 0;
const toast = (t) => {
  $("toast").textContent = t;
  clearTimeout(tt);
  tt = setTimeout(() => ($("toast").textContent = ""), 3500);
};
const rain = () => {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  for (let i = 0; i < 26; i++) {
    const d = document.createElement("div");
    d.className = "fall";
    d.innerHTML = mush;
    d.style.left = Math.random() * 94 + "vw";
    d.style.animationDelay = Math.random() * 1.4 + "s";
    document.body.append(d);
    setTimeout(() => d.remove(), 4800);
  }
};
all(".hrib").forEach(
  (b) =>
    (b.onclick = () => {
      if (b.classList.contains("ok")) return;
      b.classList.add("ok");
      b.disabled = true;
      found++;
      if (found < 5) toast(`Máte hřib! ${found} z 5`);
      else {
        toast("Všech pět! Děda smeká klobouk, tedy skoro.");
        $("bub").textContent = "Pět hřibů! Takového houbaře bych na oslavu pozval hned.";
        rain();
      }
    }),
);
// fotky
all(".zoom").forEach(
  (b) =>
    (b.onclick = () => {
      const i = b.querySelector("img");
      $("big").src = i.src;
      $("big").alt = i.alt;
      $("dlg").showModal();
    }),
);
$("cl").onclick = () => $("dlg").close();
$("dlg").onclick = (e) => {
  if (e.target === $("dlg")) $("dlg").close();
};
// čepování
let L = 0,
  pouring = false,
  last = 0,
  speed = 40,
  best = null;
const showBest = () => {
  if (best !== null) $("best").textContent = +best === 0 ? "přesně na rysku" : `${best} % od rysky`;
};
showBest();
const draw = () => {
  $("lev").style.height = L + "%";
  $("lev").style.setProperty("--f", L > 2 ? Math.min(30, L * 0.5) : 0);
};
const stop = () => {
  if (!pouring) return;
  pouring = false;
  $("tap").classList.remove("on");
  const d = Math.round(Math.abs(L - 80));
  let t;
  if (L >= 97) t = "Teče to přes okraj! Děda běží pro hadr.";
  else if (d <= 1) t = "Přesně na rysku! Děda vás bere za výčep.";
  else if (d <= 5) t = "Poctivá míra. Děda spokojeně mručí.";
  else if (L < 80) t = L < 40 ? "To je vzorek, ne pivo." : "Pod míru. Děda si vás změřil pohledem.";
  else t = "Nad míru. Děda si nestěžuje.";
  $("verd").textContent = t;
  if (L < 97 && (best === null || d < +best)) {
    best = d;
    showBest();
  }
  if (d <= 1) rain();
  $("pour").textContent = "Natočit další";
};
const tick = (t) => {
  if (!pouring) return;
  L = Math.min(97, L + speed * Math.min(0.05, (t - last) / 1000));
  last = t;
  draw();
  if (L >= 97) stop();
  else requestAnimationFrame(tick);
};
const start = () => {
  if (pouring) return;
  L = 0;
  speed = 30 + Math.random() * 38;
  pouring = true;
  last = performance.now();
  $("tap").classList.add("on");
  $("verd").textContent = "Teče…";
  $("pour").textContent = "Teď pustit!";
  requestAnimationFrame(tick);
};
const P = $("pour");
P.onpointerdown = (e) => {
  if (e.button) return;
  P.setPointerCapture(e.pointerId);
  start();
};
P.onpointerup = P.onpointercancel = P.onblur = stop;
P.oncontextmenu = (e) => e.preventDefault();
P.onkeydown = (e) => {
  if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    if (!e.repeat) start();
  }
};
P.onkeyup = (e) => {
  if (e.key === " " || e.key === "Enter") stop();
};
// plánovač
const kind = {
  svatba: ["svatba", "Na svatbu si vezmu čistý klobouk."],
  oslava: ["oslava", "Dort nechte na mně. Tedy vedle mě."],
  firma: ["firemní akce", "Šéf platí? Tak to přijdu taky."],
  sraz: ["sraz", "Po letech se pozná každý. Podle smíchu."],
};
const wants = {
  lokal: "lokál",
  pergola: "zahrádka s pergolou",
  deti: "dětská zahrádka",
  gril: "grilování",
  hudba: "hudba",
};
const n = new Date();
$("dat").min = [
  n.getFullYear(),
  String(n.getMonth() + 1).padStart(2, "0"),
  String(n.getDate()).padStart(2, "0"),
].join("-");
const upd = () => {
  const k = Object.keys(kind).find((x) => $("k-" + x).checked) || "svatba",
    h = +$("hostu").value,
    w = Object.keys(wants)
      .filter((x) => $("z-" + x).checked)
      .map((x) => wants[x]),
    d = $("dat").value.split("-").map(Number);
  $("nh").textContent = h + " hostů";
  $("crowd").innerHTML = mush.repeat(h);
  $("rada").textContent = kind[k][1];
  $("txt").textContent =
    `Dobrý den,\nrádi bychom si pronajali Pivnici Houba.\n\nAkce: ${kind[k][0]}\nTermín: ${d.length === 3 ? `${d[2]}. ${d[1]}. ${d[0]}` : "podle domluvy"}\nPočet hostů: asi ${h}\nZájem máme o: ${w.join(", ") || "domluvíme se na místě"}\n\nMůžeme se přijít podívat?`;
};
$("fm").addEventListener("input", upd);
$("fm").addEventListener("change", upd);
$("fm").onsubmit = (e) => e.preventDefault();
upd();
all(".pick").forEach(
  (b) =>
    (b.onclick = () => {
      $("k-" + b.dataset.k).click();
      $("plan").scrollIntoView();
    }),
);
$("cp").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("txt").textContent);
    toast("Zkopírováno, stačí poslat.");
  } catch {
    getSelection().selectAllChildren($("txt"));
    toast("Text je označený, zkopírujte ho ručně.");
  }
};

// odeslání poptávky na e-mail
$("send").onsubmit = async (e) => {
  e.preventDefault();
  const stav = $("stav"),
    btn = $("odeslat");
  if (KLIC === "SEM KLIC") {
    stav.textContent = "Odesílání ještě není zapnuté. Zkopírujte prosím text a pošlete ho hospodě.";
    return;
  }
  const data = new FormData($("send"));
  data.append("access_key", KLIC);
  data.append("subject", "Poptávka pronájmu: Pivnice Houba");
  data.append("replyto", $("mail").value);
  data.append("message", $("txt").textContent);
  btn.disabled = true;
  stav.textContent = "Odesílám…";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    const o = await r.json();
    if (!r.ok || !o.success) throw new Error(o.message);
    $("send").reset();
    stav.textContent = "Odesláno! Ozveme se vám.";
    rain();
  } catch {
    stav.textContent = "Odeslání se nepovedlo. Zkuste to znovu, nebo text zkopírujte a pošlete e-mailem.";
  }
  btn.disabled = false;
};

// odkaz na osobní údaje rozbalí text v patičce
all(".gdpr").forEach((a) => (a.onclick = () => ($("soukromi").open = true)));
