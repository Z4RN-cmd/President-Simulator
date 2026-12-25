// Riot Control: tower defense mode. Uses helpers from the main page (S, li, beep, PR, store, toast).
// Non-violent by design: units calm the crowd down, and calmed people go home.
const Riot = (() => {
  const W = 10, H = 12, C = 40;
  const ROAD = [[-1,1],[7,1],[7,4],[2,4],[2,7],[8,7],[8,10],[4,10],[4,11]];
  const PALACE = [4, 11];
  const UNITS = [
    { id:["Polisi Magang","Trainee Police"], how:["Meniup peluit","Blows a whistle"], cost:100, range:1.6, power:9,  rate:.9,  col:"#8ecae6", kind:"one" },
    { id:["Polisi Biasa","Police Officer"], how:["Bicara lewat megafon","Talks by megaphone"], cost:220, range:2.2, power:22, rate:.85, col:"#2b6cb0", kind:"one" },
    { id:["Special Force","Special Force"], how:["Barisan tameng memperlambat massa","Shield line slows the crowd"], cost:450, range:2.0, power:50, rate:1, col:"#3d4a5c", kind:"slow" },
    { id:["Ultimate Force","Ultimate Force"], how:["Semprotan air sejuk ke area","Cool mist over an area"], cost:900, range:2.6, power:60, rate:1.3, col:"#c8962e", kind:"area" }
  ];
  const FOES = {
    warga: { hp:60,  speed:1.0, pay:14, col:"#e07a2f", r:9 },
    cepat: { hp:45,  speed:1.8, pay:16, col:"#d9466f", r:8 },
    besar: { hp:200, speed:.7,  pay:35, col:"#7b4b94", r:12 },
    orator:{ hp:900, speed:.55, pay:200, col:"#b3362b", r:15 }
  };
  const DIFF = [
    { waves:3,  money:500, hp:20, mult:1,    tired:false },
    { waves:5,  money:450, hp:15, mult:1.2,  tired:false },
    { waves:10, money:450, hp:10, mult:1.15, tired:true }
  ];
  const TXT = {
    id: { title:"Riot Control", intro:"Massa berjalan menuju istana. Tempatkan pasukan di tepi jalan untuk menenangkan mereka sampai pulang. Tidak ada yang terluka.", diff:["Easy","Normal","Realistic"], desc:["3 wave. Cocok untuk belajar.","5 wave. Massa lebih keras kepala.","10 wave. Pasukan bisa lelah dan perlu istirahat."], start:"Mulai bertahan", menu:"Menu utama", wave:"Wave", money:"Dana", safe:"Istana", next:"Mulai wave", running:"Wave berjalan", pause:"Jeda", resume:"Lanjut", auto:"Otomatis", up:"Upgrade", sell:"Tarik", max:"Level maksimal", pick:"Pilih pasukan, lalu ketuk kotak rumput.", road:"Tidak bisa ditaruh di jalan atau istana.", poor:"Dana belum cukup.", win:"Kota kembali damai!", lose:"Massa mencapai istana.", calmed:"Warga ditenangkan", again:"Main lagi", best:"Rekor: {s} bintang", coming:"Berikutnya", types:{warga:"Warga",cepat:"Pelari",besar:"Rombongan spanduk",orator:"Orator utama"}, lvl:"Lv", tired:"Istirahat" },
    en: { title:"Riot Control", intro:"A crowd is marching to the palace. Place units beside the road to calm people until they go home. Nobody gets hurt.", diff:["Easy","Normal","Realistic"], desc:["3 waves. Good for learning.","5 waves. A more stubborn crowd.","10 waves. Units get tired and need rest."], start:"Start defending", menu:"Main menu", wave:"Wave", money:"Funds", safe:"Palace", next:"Start wave", running:"Wave in progress", pause:"Pause", resume:"Resume", auto:"Auto", up:"Upgrade", sell:"Withdraw", max:"Max level", pick:"Choose a unit, then tap a grass tile.", road:"You cannot place units on the road or palace.", poor:"Not enough funds.", win:"The city is peaceful again!", lose:"The crowd reached the palace.", calmed:"People calmed", again:"Play again", best:"Best: {s} stars", coming:"Coming next", types:{warga:"Citizen",cepat:"Runner",besar:"Banner group",orator:"Lead speaker"}, lvl:"Lv", tired:"Resting" }
  };
  let G = null, diff = 1, raf = 0, last = 0;
  const L = () => TXT[S.lang];
  const $ = q => document.querySelector(q);

  // road geometry
  const segs = ROAD.slice(1).map((b, i) => { const a = ROAD[i]; return { a, b, len: Math.abs(b[0]-a[0]) + Math.abs(b[1]-a[1]) }; });
  const LEN = segs.reduce((s, x) => s + x.len, 0);
  const at = d => { for (const s of segs) { if (d <= s.len) { const k = d / s.len; return [s.a[0] + (s.b[0]-s.a[0])*k, s.a[1] + (s.b[1]-s.a[1])*k]; } d -= s.len; } return PALACE; };
  const onRoad = (x, y) => segs.some(s => x >= Math.min(s.a[0],s.b[0]) && x <= Math.max(s.a[0],s.b[0]) && y >= Math.min(s.a[1],s.b[1]) && y <= Math.max(s.a[1],s.b[1]));

  function newGame() {
    const d = DIFF[diff];
    G = { diff, money:d.money, hp:d.hp, max:d.hp, wave:0, queue:[], foes:[], units:[], fx:[], spawn:0, calmed:0, pick:0, sel:null, paused:false, speed:1, auto:false, over:null, wait:0 };
  }
  function waveList(n) {
    const total = DIFF[G.diff].waves, list = [];
    for (let i = 0; i < 6 + n * 3; i++) list.push(n >= 2 && i % 4 === 3 ? "cepat" : "warga");
    for (let i = 0; i < n - 2; i++) list.splice(3 + i * 4, 0, "besar");
    if (n === total) list.push("orator");
    return list;
  }
  function startWave() {
    if (!G || G.over || G.queue.length || G.foes.length) return;
    G.wave++; G.queue = waveList(G.wave); G.spawn = 0; beep(440, 560, 700); hud();
  }

  // ---------- simulation ----------
  function step(dt) {
    const d = DIFF[G.diff];
    if (G.queue.length && (G.spawn -= dt) <= 0) {
      const type = G.queue.shift(), f = FOES[type], hp = Math.round(f.hp * d.mult * (1 + (G.wave - 1) * .14));
      G.foes.push({ type, hp, max:hp, d:0, slow:0 }); G.spawn = .75;
    }
    for (const f of G.foes) { f.slow = Math.max(0, f.slow - dt); f.d += FOES[f.type].speed * (f.slow ? .5 : 1) * dt; }
    for (const u of G.units) {
      const k = UNITS[u.k];
      u.cd -= dt; if (u.rest > 0) { u.rest -= dt; continue; }
      if (u.cd > 0) continue;
      const range = k.range + (u.lv - 1) * .25;
      const near = G.foes.filter(f => { const p = at(f.d); return f.hp > 0 && Math.hypot(p[0]-u.x, p[1]-u.y) <= range; }).sort((a, b) => b.d - a.d);
      if (!near.length) continue;
      const hit = k.kind === "area" ? near : near.slice(0, 1), power = k.power * (1 + (u.lv - 1) * .6);
      for (const f of hit) { f.hp -= power; if (k.kind === "slow") f.slow = 1.5; }
      G.fx.push({ t:.18, from:[u.x,u.y], to:at(near[0].d), col:k.col, area:k.kind === "area" ? range : 0 });
      u.cd = k.rate;
      if (d.tired && ++u.shots >= 14) { u.shots = 0; u.rest = 3.5; }
    }
    G.foes = G.foes.filter(f => {
      if (f.hp <= 0) { G.money += FOES[f.type].pay; G.calmed++; G.fx.push({ t:.7, happy:at(f.d) }); return false; }
      if (f.d >= LEN) { G.hp -= f.type === "orator" ? 8 : f.type === "besar" ? 3 : 1; beep(180, 140); return false; }
      return true;
    });
    G.fx = G.fx.filter(e => (e.t -= dt) > 0);
    if (G.hp <= 0) return end(false);
    if (G.wave && !G.queue.length && !G.foes.length) {
      if (G.wave >= d.waves) return end(true);
      if (!G.wait) { G.wait = 2; G.money += 60 + G.wave * 15; hud(); }
      else if (G.auto && (G.wait -= dt) <= .01) { G.wait = 0; startWave(); }
    } else G.wait = 0;
  }
  function end(win) {
    G.over = win ? "win" : "lose";
    if (win) { const stars = G.hp === G.max ? 3 : G.hp >= G.max / 2 ? 2 : 1; G.stars = stars; if (G.diff === 2 && stars >= 2) unlockTM(); PR.riot = PR.riot || [0,0,0]; PR.riot[G.diff] = Math.max(PR.riot[G.diff], stars); store("ps-pref", PR); beep(523,659,784,1046); }
    else beep(330,260,196);
    mount();
  }

  // ---------- drawing ----------
  const THEME = {
    now:    { a:"#8fc473", b:"#86bd6a", road:"#8d9096", edge:"#d9d4c0", line:"#f4eecb", deco:"tree" },
    past:   { a:"#b5a77f", b:"#ad9f77", road:"#8a7a60", edge:"#6f6149", line:"#cbbd99", deco:"sand" },
    future: { a:"#221b4a", b:"#1e1842", road:"#3b3570", edge:"#38e8ff", line:"#ff58c8", deco:"light" }
  };
  let bg = null, bgEra = "", clock = 0;
  const P = v => v * C + C / 2;
  const oval = (g, x, y, a, b, col) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); };
  function backdrop(era) {
    if (bg && bgEra === era) return bg;
    const c = document.createElement("canvas"); c.width = W*C*2; c.height = H*C*2;
    const g = c.getContext("2d"), T = THEME[era]; g.scale(2, 2);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      g.fillStyle = (x + y) % 2 ? T.b : T.a; g.fillRect(x*C, y*C, C, C);
      for (let i = 0; i < 4; i++) { g.fillStyle = "#ffffff1c"; g.fillRect(x*C + (x*17+y*29+i*13) % 36, y*C + (x*31+y*11+i*19) % 36, 2, 4); }
    }
    const path = (w, col, dash) => { g.strokeStyle = col; g.lineWidth = w; g.lineJoin = "round"; g.setLineDash(dash || []); g.beginPath(); ROAD.forEach((p, i) => i ? g.lineTo(P(p[0]), P(p[1])) : g.moveTo(P(p[0]), P(p[1]))); g.stroke(); g.setLineDash([]); };
    path(C + 6, "#0003"); path(C + 2, T.edge); path(C - 6, T.road); path(2, T.line, [9, 9]);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (onRoad(x, y) || (x*7 + y*13) % 11 || y >= 10) continue;
      const cx = x*C + 31, cy = y*C + 30;
      if (T.deco === "tree") { oval(g, cx, cy+8, 9, 3, "#0003"); oval(g, cx, cy, 8, 9, "#3f8f55"); oval(g, cx-3, cy-3, 4, 4, "#62ad6e"); }
      else if (T.deco === "sand") { for (let i = 0; i < 3; i++) oval(g, cx - 8 + i*7, cy + 4 - (i === 1) * 5, 6, 4, "#8c7a52"); }
      else { g.fillStyle = "#38e8ff"; g.fillRect(cx-1, cy-10, 2, 14); oval(g, cx, cy-11, 4, 4, "#ffe36b"); oval(g, cx, cy-11, 9, 9, "#ffe36b33"); }
    }
    const x = P(PALACE[0]), y = PALACE[1]*C, f = era === "future";
    oval(g, x, y+40, 36, 6, "#0004");
    g.fillStyle = f ? "#cfdcf5" : "#fbf7ee"; g.fillRect(x-30, y+10, 60, 30);
    g.fillStyle = f ? "#38e8ff" : "#c8962e"; g.beginPath(); if (f) g.arc(x, y+12, 24, Math.PI, 0); else { g.moveTo(x-36, y+12); g.lineTo(x, y-8); g.lineTo(x+36, y+12); } g.fill();
    g.fillStyle = "#d9cdb4"; for (let i = -24; i <= 20; i += 11) g.fillRect(x+i, y+14, 4, 24);
    g.fillStyle = "#7a4e2d"; g.fillRect(x-6, y+24, 12, 16);
    bg = c; bgEra = era; return c;
  }
  const FOE_ID = { warga:0, cepat:1, besar:2, orator:3 };
  function draw() {
    const cv = $("#rc"); if (!cv || !G) return;
    if (cv.width !== W*C*2) { cv.width = W*C*2; cv.height = H*C*2; }
    const g = cv.getContext("2d"), era = S.era || "now";
    g.setTransform(2, 0, 0, 2, 0, 0); g.drawImage(backdrop(era), 0, 0, W*C, H*C);
    const img = (kind, x, y, size) => { const s = sprite(kind, era); if (s.complete) g.drawImage(s, x - size/2, y - size/2, size, size); };
    const ring = (x, y, r) => { g.fillStyle = "#ffffff30"; g.strokeStyle = "#fff"; g.lineWidth = 1.5; g.beginPath(); g.arc(P(x), P(y), r*C, 0, 7); g.fill(); g.stroke(); };
    if (G.sel) ring(G.sel.x, G.sel.y, UNITS[G.sel.k].range + (G.sel.lv - 1) * .25);
    const all = G.units.map(u => ({ y:u.y, u })).concat(G.foes.map(f => ({ y:at(f.d)[1], f }))).sort((a, b) => a.y - b.y);
    for (const { u, f } of all) {
      if (u) {
        const x = P(u.x), y = P(u.y) + (u.cd > UNITS[u.k].rate - .12 ? -3 : 0);
        img("u" + u.k, x, y - 4, 46);
        for (let i = 0; i < u.lv; i++) oval(g, x - 8 + i*8, P(u.y) + 19, 3, 3, "#ffe066");
        if (u.rest > 0) { g.fillStyle = "#fff"; g.font = "bold 14px sans-serif"; g.fillText("zZ", x+8, y-18); }
      } else {
        const [fx, fy] = at(f.d), k = FOE_ID[f.type], size = [38, 36, 46, 56][k];
        const x = P(fx), y = P(fy) + Math.sin(clock * 10 + f.d * 7) * 1.8;
        img("f" + k, x, y - 4, size);
        g.fillStyle = "#0007"; g.fillRect(x-13, y + size/2 - 3, 26, 5);
        g.fillStyle = f.slow ? "#6ec6ff" : "#ff5a4d"; g.fillRect(x-12, y + size/2 - 2, 24 * Math.max(0, f.hp/f.max), 3);
      }
    }
    for (const e of G.fx) {
      if (e.happy) { const x = P(e.happy[0]), y = P(e.happy[1]) - (.7 - e.t) * 34; oval(g, x, y, 10, 10, "#ffd84d"); oval(g, x-3, y-2, 1.5, 2, "#222"); oval(g, x+3, y-2, 1.5, 2, "#222"); g.strokeStyle = "#222"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y+1, 4.5, .2, 2.9); g.stroke(); for (let i = 0; i < 5; i++) { const a = i * 1.26, r = 12 + (.7 - e.t) * 22; oval(g, x + Math.cos(a)*r, y + Math.sin(a)*r, 2, 2, "#fff"); } continue; }
      if (e.area) ring(e.from[0], e.from[1], e.area);
      const x = P(e.from[0]), y = P(e.from[1]) - 6, tx = P(e.to[0]), ty = P(e.to[1]);
      for (let i = 1; i <= 3; i++) { const k = i / 3 - e.t; if (k > 0) { g.strokeStyle = e.col; g.lineWidth = 2.5; g.beginPath(); g.arc(x + (tx-x)*k, y + (ty-y)*k, 4 + i*2, Math.atan2(ty-y, tx-x) - 1, Math.atan2(ty-y, tx-x) + 1); g.stroke(); } }
    }
  }

  // ---------- interface ----------
  const unitPanel = () => {
    const l = L(), k = li(), u = G.sel;
    if (u) {
      const up = Math.round(UNITS[u.k].cost * .8 * u.lv);
      return `<div class="row"><strong>${UNITS[u.k].id[k]} ${l.lvl} ${u.lv}</strong><span class="row"><button data-r="up" ${u.lv >= 3 || G.money < up ? "disabled" : ""}>${u.lv >= 3 ? l.max : `${l.up} ${up}`}</button><button data-r="sell">${l.sell} +${Math.round(u.spent * .6)}</button></span></div>`;
    }
    return `<span class="mute">${UNITS[G.pick].how[k]}. ${l.pick}</span>`;
  };
  function hud() {
    const h = $("#rhud"); if (!h || !G) return;
    const l = L(), d = DIFF[G.diff], busy = G.queue.length || G.foes.length;
    const html = `<div class="stat"><span class="mute">${l.wave}</span><b>${G.wave}/${d.waves}</b></div><div class="stat"><span class="mute">${l.money}</span><b>${G.money}</b></div><div class="stat"><span class="mute">${l.safe}</span><b>${Math.max(0, G.hp)}/${G.max}</b></div>`;
    if (h.innerHTML !== html) h.innerHTML = html;
    const b = $("#rnext"); if (b) { b.disabled = !!busy; b.textContent = busy ? l.running : `${l.next} ${G.wave + 1}`; }
    const nx = $("#rcoming");
    if (nx) { const n = G.wave + 1, c = {}; if (n <= d.waves) waveList(n).forEach(t => c[t] = (c[t] || 0) + 1); nx.textContent = n <= d.waves ? `${l.coming}: ` + Object.entries(c).map(([t, v]) => `${v} ${l.types[t]}`).join(", ") : ""; }
    document.querySelectorAll("[data-r=pick]").forEach(x => { x.classList.toggle("poor", G.money < UNITS[x.dataset.v].cost); });
    const p = $("#rpanel"); if (p) { const s = unitPanel(); if (p.dataset.s !== s) { p.innerHTML = s; p.dataset.s = s; } }
  }
  function mount() {
    const root = $("#riot"); if (!root) return;
    const l = L(), k = li();
    if (!G) {
      root.innerHTML = `<div class="col narrow"><h1>${l.title}</h1><p>${l.intro}</p><div class="modes">${l.diff.map((n, i) => `<button data-r="diff" data-v="${i}" aria-pressed="${diff === i}"><strong>${n}</strong><small>${l.desc[i]}</small>${PR.riot?.[i] ? `<small>${l.best.replace("{s}", PR.riot[i])}</small>` : ""}</button>`).join("")}</div>
      <div class="card">${UNITS.map(u => `<div class="head"><span class="av" style="background:${u.col}">${u.cost}</span><div><strong>${u.id[k]}</strong><br><span class="mute">${u.how[k]}</span></div></div>`).join("")}</div>
      <button class="primary" data-r="start">${l.start}</button><button data-a="menu">${l.menu}</button></div>`;
      return;
    }
    if (G.over) {
      const win = G.over === "win";
      root.innerHTML = `<div class="col narrow"><div class="card" style="text-align:center">${win ? confetti() : ""}<h2>${win ? l.win : l.lose}</h2><div class="rank">${win ? ["B","A","A+"][G.stars-1] : "D"}</div><div class="stars">${[1,2,3].map(i => `<span class="${win && i <= G.stars ? "on" : ""}">★</span>`).join("")}</div>
      <p>${l.wave}: <strong>${G.wave}/${DIFF[G.diff].waves}</strong><br>${l.calmed}: <strong>${G.calmed}</strong></p>
      <button class="primary" data-r="start">${l.again}</button><button data-r="setup">${l.diff.join(" / ")}</button><button data-a="menu">${l.menu}</button></div></div>`;
      return;
    }
    root.innerHTML = `<div class="rgame"><div class="col"><div id="rhud" class="hud"></div><canvas id="rc" width="${W*C}" height="${H*C}" role="img" aria-label="${l.title}"></canvas></div>
    <div class="col"><div class="units">${UNITS.map((u, i) => `<button data-r="pick" data-v="${i}" aria-pressed="${G.pick === i && !G.sel}"><i style="background:${u.col}"></i><strong>${u.id[k]}</strong><small>${u.cost}</small></button>`).join("")}</div>
    <div class="card" id="rpanel"></div>
    <button class="primary" id="rnext" data-r="wave"></button><span class="mute" id="rcoming"></span>
    <div class="row left"><button data-r="pause" aria-pressed="${G.paused}">${G.paused ? l.resume : l.pause}</button><button data-r="speed">${G.speed}x</button><button data-r="auto" aria-pressed="${G.auto}">${l.auto}</button><button data-r="quit">${l.menu}</button></div></div></div>`;
    hud(); draw();
  }
  function loop(now) {
    if (S.view !== "riot") { raf = 0; return; }
    let dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (G && !G.over && !G.paused && !phone && !document.hidden) for (let i = 0; i < G.speed && !G.over; i++) step(dt);
    clock = now / 1000; if (G && !G.over) { hud(); draw(); }
    raf = requestAnimationFrame(loop);
  }
  function show() { mount(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }

  function place(x, y) {
    const found = G.units.find(u => u.x === x && u.y === y);
    if (found) { G.sel = found; return; }
    if (G.sel) { G.sel = null; return; }
    if (onRoad(x, y) || (y >= 10 && Math.abs(x - PALACE[0]) <= 1)) return toast(L().road);
    const k = UNITS[G.pick];
    if (G.money < k.cost) return toast(L().poor);
    G.money -= k.cost; G.units.push({ k:G.pick, x, y, lv:1, cd:0, shots:0, rest:0, spent:k.cost }); beep(700, 900);
  }
  document.addEventListener("click", e => {
    if (S.view !== "riot") return;
    const cv = e.target.closest("#rc");
    if (cv && G && !G.over) {
      const r = cv.getBoundingClientRect();
      place(Math.floor((e.clientX - r.left) / r.width * W), Math.floor((e.clientY - r.top) / r.height * H));
      mount(); return;
    }
    const el = e.target.closest("[data-r]"); if (!el || el.disabled) return;
    const a = el.dataset.r, v = +el.dataset.v;
    if (a === "diff") diff = v;
    else if (a === "start") newGame();
    else if (a === "setup" || a === "quit") { if (a === "quit") { G = null; S.view = "menu"; return render(true); } G = null; }
    else if (a === "pick") { G.pick = v; G.sel = null; }
    else if (a === "wave") { G.wait = 0; startWave(); }
    else if (a === "pause") G.paused = !G.paused;
    else if (a === "speed") G.speed = G.speed % 3 + 1;
    else if (a === "auto") G.auto = !G.auto;
    else if (a === "up") { const u = G.sel, c = Math.round(UNITS[u.k].cost * .8 * u.lv); if (u.lv < 3 && G.money >= c) { G.money -= c; u.spent += c; u.lv++; beep(660, 880); } }
    else if (a === "sell") { G.money += Math.round(G.sel.spent * .6); G.units = G.units.filter(u => u !== G.sel); G.sel = null; }
    mount();
  });
  document.addEventListener("keydown", e => {
    if (S.view !== "riot" || !G || G.over || phone) return;
    if ("1234".includes(e.key)) { G.pick = +e.key - 1; G.sel = null; mount(); }
    else if (e.key === " ") { e.preventDefault(); if (G.queue.length || G.foes.length) G.paused = !G.paused; else startWave(); mount(); }
  });
  // exposed for testing
  return { show, reset: () => { G = null; }, _sim: (d, fn) => { diff = d; newGame(); return fn(G, { step, startWave, place, UNITS, onRoad, at, LEN }); } };
})();
