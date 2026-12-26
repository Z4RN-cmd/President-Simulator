/* visual effects: background, wormhole, day stamp, money, clicks */
const FX = (() => {
  const still = () => (typeof PR !== "undefined" && PR.lite) || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const add = (cls, text, x, y, ms) => { const d = document.createElement("div"); d.className = cls; d.textContent = text || ""; d.setAttribute("aria-hidden", "true"); if (x !== undefined) { d.style.left = x + "px"; d.style.top = y + "px"; } document.body.appendChild(d); setTimeout(() => d.remove(), ms); return d; };
  const fit = (c) => { const k = Math.min(devicePixelRatio || 1, 1.5); c.width = innerWidth * k; c.height = innerHeight * k; const g = c.getContext("2d"); g.setTransform(k, 0, 0, k, 0, 0); return g; };

  // ---------- living background ----------
  let sky, g, era = "now", raf = 0, last = 0;
  const dots = Array.from({ length: 46 }, () => ({ x: Math.random(), y: Math.random(), s: Math.random(), p: Math.random() * 7 }));
  function draw(t) {
    const W = innerWidth, H = innerHeight;
    g.clearRect(0, 0, W, H);
    const col = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#4fd1ac";
    g.fillStyle = g.strokeStyle = col;
    if (era === "future") {
      g.globalAlpha = .13; g.lineWidth = 1;
      const top = H * .72, off = (t / 60) % 40;
      for (let y = top + off; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      for (let x = -6; x <= 6; x++) { g.beginPath(); g.moveTo(W / 2 + x * 30, top); g.lineTo(W / 2 + x * W / 6, H); g.stroke(); }
    }
    for (const d of dots) {
      const rise = era === "past" ? 9000 : era === "future" ? 2500 : 5200;
      const y = ((d.y - (still() ? 0 : t / (rise * (8 - d.s * 4)))) % 1 + 1) % 1 * H;
      const x = d.x * W + (still() ? 0 : Math.sin(t / 2600 + d.p) * (era === "past" ? 26 : 12));
      const r = 1 + d.s * (era === "past" ? 2.4 : 1.8);
      g.globalAlpha = .12 + .3 * Math.abs(Math.sin((still() ? 0 : t / 1300) + d.p));
      if (era === "future") g.fillRect(x, y, 1.6, r * 5);
      else { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    }
    g.globalAlpha = 1;
  }
  function loop(t) { raf = 0; if (document.hidden) return; if (t - last > 33) { last = t; draw(t); } if (!still()) raf = requestAnimationFrame(loop); }
  function scene(e) {
    era = e;
    if (!sky) {
      sky = document.createElement("canvas"); sky.id = "sky"; sky.setAttribute("aria-hidden", "true"); document.body.prepend(sky); g = fit(sky);
      addEventListener("resize", () => { g = fit(sky); draw(performance.now()); });
      document.addEventListener("visibilitychange", () => { if (!document.hidden && !raf) raf = requestAnimationFrame(loop); });
    }
    if (still()) { cancelAnimationFrame(raf); raf = 0; if (typeof PR !== "undefined" && PR.lite) g.clearRect(0, 0, innerWidth, innerHeight); else draw(0); return; }
    if (!raf) raf = requestAnimationFrame(loop);
  }

  // ---------- wormhole ----------
  const YEAR = { past: 1942, now: new Date().getFullYear(), future: 3072 };
  let busy = false;
  function whoosh(sec) {
    if (typeof PR !== "undefined" && !PR.sound) return;
    try {
      const a = new AudioContext(), o = a.createOscillator(), o2 = a.createOscillator(), v = a.createGain(), at = a.currentTime;
      o.type = "sawtooth"; o2.type = "sine";
      o.frequency.setValueAtTime(50, at); o.frequency.exponentialRampToValueAtTime(420, at + sec * .75); o.frequency.exponentialRampToValueAtTime(70, at + sec);
      o2.frequency.setValueAtTime(180, at); o2.frequency.exponentialRampToValueAtTime(1300, at + sec * .8);
      v.gain.setValueAtTime(.001, at); v.gain.exponentialRampToValueAtTime(.05, at + sec * .6); v.gain.exponentialRampToValueAtTime(.001, at + sec);
      o.connect(v); o2.connect(v); v.connect(a.destination); o.start(); o2.start(); o.stop(at + sec); o2.stop(at + sec); setTimeout(() => a.close(), sec * 1000 + 300);
    } catch (e) {}
  }
  function wormhole(from, to, done) {
    if (busy) return;
    busy = true;
    const c = document.createElement("canvas"); c.id = "worm"; c.setAttribute("role", "img"); c.setAttribute("aria-label", "Wormhole " + YEAR[to]); document.body.appendChild(c);
    const x = fit(c), dur = still() ? 700 : 3800, t0 = performance.now();
    const stars = Array.from({ length: 170 }, (_, i) => ({ a: Math.random() * 6.283, z: Math.random(), h: i % 3 }));
    const tint = { past: ["#ffd9a0", "#d99a4e", "#8a5a2b"], now: ["#7dffd4", "#4fd1ac", "#2b6cb0"], future: ["#8ee9ff", "#b07cff", "#ff58c8"] }[to];
    let over = false;
    const end = () => { if (over) return; over = true; busy = false; c.remove(); done(); };
    c.onclick = end;
    whoosh(dur / 1000);
    const frame = (n) => {
      if (over) return;
      const k = Math.min(1, (n - t0) / dur), W = innerWidth, H = innerHeight, R = Math.hypot(W, H) / 2;
      const move = still() ? 0 : (n - t0) / 1000, warp = Math.sin(k * Math.PI);
      const cx = W / 2 + Math.sin(move * 2.1) * 26 * warp, cy = H / 2 + Math.cos(move * 1.7) * 20 * warp;
      x.globalCompositeOperation = "source-over"; x.fillStyle = "rgba(3,2,12,.38)"; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = "lighter";
      // tunnel rings
      for (let i = 0; i < 22; i++) {
        const z = (i / 22 + move * (.25 + warp * .55)) % 1, r = Math.pow(z, 2.3) * R * 1.25 + 6, spin = move * 1.6 + i * .5;
        x.strokeStyle = tint[i % 3]; x.globalAlpha = Math.min(1, z * 1.4) * .75; x.lineWidth = 1 + z * 12;
        for (let s = 0; s < 3; s++) { x.beginPath(); x.ellipse(cx, cy, r, r * (.82 + .1 * Math.sin(move + i)), spin, s * 2.094, s * 2.094 + 1.5); x.stroke(); }
      }
      // star streaks
      for (const s of stars) {
        const z = (s.z + move * (.3 + warp * .9)) % 1, r0 = Math.pow(z, 2) * R * 1.4, r1 = r0 + 4 + z * z * 130 * warp, a = s.a + move * .4 + z * 1.2;
        x.strokeStyle = tint[s.h]; x.globalAlpha = z; x.lineWidth = 1 + z * 1.6;
        x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a + .05) * r1, cy + Math.sin(a + .05) * r1); x.stroke();
      }
      const glow = x.createRadialGradient(cx, cy, 0, cx, cy, 120 + warp * 60);
      glow.addColorStop(0, "#ffffff"); glow.addColorStop(.25, tint[0] + "99"); glow.addColorStop(1, "transparent");
      x.globalAlpha = .55 + .35 * warp; x.fillStyle = glow; x.fillRect(0, 0, W, H);
      // year counter
      x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; x.textAlign = "center"; x.textBaseline = "middle";
      const e = Math.min(1, Math.max(0, (k - .1) / .72)), ease = e < .5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2;
      const year = Math.round(YEAR[from] + (YEAR[to] - YEAR[from]) * ease), size = Math.min(W / 5, 96);
      x.font = `800 ${size}px "Bricolage Grotesque",system-ui,sans-serif`; x.lineWidth = 8; x.strokeStyle = "#03020c"; x.strokeText(year, cx, cy); x.fillStyle = "#fff"; x.fillText(year, cx, cy);
      if (k > .86) { x.globalAlpha = Math.min(1, (k - .86) / .12); x.fillStyle = "#fff"; x.fillRect(0, 0, W, H); }
      if (k < 1) requestAnimationFrame(frame); else end();
    };
    x.fillStyle = "#03020c"; x.fillRect(0, 0, innerWidth, innerHeight);
    requestAnimationFrame(frame);
    setTimeout(end, dur + 1500);
  }

  // ---------- small moments ----------
  let dayKey = "";
  function newDay(key, label, crisis) {
    if (key === dayKey) return;
    dayKey = key;
    if (still()) return;
    add("stamp" + (crisis ? " bad" : ""), (crisis ? "⚠ " : "") + label, undefined, undefined, 1300);
    if (crisis) { const a = document.querySelector("#app"); a.classList.add("shake"); setTimeout(() => a.classList.remove("shake"), 550); }
  }
  function money(el, diff, text) {
    if (still()) return;
    const r = el.getBoundingClientRect();
    add("float" + (diff < 0 ? " down" : ""), (diff < 0 ? "−" : "+") + text, r.left + 8, Math.max(60, r.top - 8), 1400);
  }
  document.addEventListener("pointerdown", (e) => { if (!still() && e.target.closest("button")) add("ripple", "", e.clientX, e.clientY, 500); });
  // ---------- pixel style: turn pictures into real low-resolution pixels ----------
  function pixelate() {
    if (document.documentElement.getAttribute("data-style") !== "pixel") return;
    document.querySelectorAll("svg.pic").forEach((s) => {
      const c = document.createElement("canvas"); c.width = 107; c.height = 50; c.className = s.getAttribute("class") + " pix";
      const label = s.getAttribute("aria-label"); if (label) { c.setAttribute("role", "img"); c.setAttribute("aria-label", label); } else c.setAttribute("aria-hidden", "true");
      const copy = s.cloneNode(true); copy.setAttribute("xmlns", "http://www.w3.org/2000/svg"); copy.setAttribute("width", "320"); copy.setAttribute("height", "150");
      const img = new Image();
      img.onload = () => { if (!s.isConnected) return; c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); s.replaceWith(c); };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    });
  }
  let queued = false;
  new MutationObserver(() => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; pixelate(); }); }).observe(document.body, { childList: true, subtree: true });
  return { scene, wormhole, newDay, money };
})();
