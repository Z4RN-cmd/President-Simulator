// Online features: accounts, friends, chat, co-op, reports. Server rules live in supabase.sql.
const Online = (() => {
  const TX = {
    id: { title:"Teman & Coop", off:"Online belum tersambung. Pasang game ini di hosting dan isi config.js, sesuai PANDUAN.md. Mode solo tetap bisa dimainkan.", back:"Menu utama", solo:"Main sendiri", user:"Username", pass:"Kata sandi", login:"Masuk", reg:"Daftar", hint:"Username 3-16 huruf kecil, angka, atau _. Jangan pakai nama asli. Kata sandi minimal 6 karakter.", bad:"Username atau kata sandi tidak cocok, atau username sudah dipakai.", out:"Keluar akun", friends:"Teman", search:"Cari", coop:"Coop", find:"Cari username", add:"Tambah teman", accept:"Terima", reject:"Tolak", sent:"Menunggu jawaban", incoming:"Ingin berteman", on:"Online", offl:"Offline", none:"Belum ada teman. Cari username temanmu.", nores:"Tidak ada user ditemukan.", chat:"Chat", invite:"Ajak coop", send:"Kirim", msg:"Tulis pesan", remove:"Hapus teman", block:"Blokir", report:"Laporkan", why:"Alasan laporan", reasons:["Kata kasar","Curang","Nama tidak pantas","Mengganggu"], reported:"Laporan terkirim.", cancel:"Batal", random:"Random coop", randomD:"Main bareng pemain acak. Hanya bisa kirim pesan siap pakai.", friendD:"Untuk coop dengan teman, tekan Ajak coop di daftar teman.", invites:"Undangan coop", join:"Gabung", waiting:"Menunggu pemain kedua", leave:"Keluar ruangan", day:"Hari", yours:"Masalahmu", theirs:"Masalah {n}", picked:"Sudah memilih", thinking:"Sedang berpikir", wait:"Pilihanmu terkirim. Menunggu {n}.", money:"Kas bersama", happy:"Kebahagiaan bersama", away:"{n} terputus. Kamu boleh keluar.", left:"Ruangan ditutup. Temanmu keluar.", done:"Coop selesai", lost:"Game Over", again:"Kembali ke lobi", says:["Halo!","Kerja bagus!","Hemat uang ya","Bantu rakyat dulu","Tunggu sebentar","GG!"], susp:"Akses online dikunci sampai {d} karena 10 laporan. Kamu masih bisa main sendiri.", banned:"Akun ini dibanned karena pelanggaran berulang.", recheck:"Periksa lagi", err:{UNSAFE:"Link dan nomor telepon tidak boleh dikirim.",SLOW_DOWN:"Pelan-pelan, tunggu sebentar.",NOT_FRIENDS:"Kalian belum berteman.",ROOM_GONE:"Ruangan sudah tidak ada.",NOT_ALLOWED:"Tidak diizinkan.",other:"Gagal tersambung. Coba lagi."}, card:"Cari teman, chat, dan main coop." },
    en: { title:"Friends & Co-op", off:"Online is not connected yet. Host this game and fill in config.js, as described in PANDUAN.md. Solo play still works.", back:"Main menu", solo:"Play solo", user:"Username", pass:"Password", login:"Sign in", reg:"Sign up", hint:"Username: 3-16 lowercase letters, numbers or _. Do not use your real name. Password at least 6 characters.", bad:"Wrong username or password, or the username is taken.", out:"Sign out", friends:"Friends", search:"Search", coop:"Co-op", find:"Search username", add:"Add friend", accept:"Accept", reject:"Decline", sent:"Waiting for reply", incoming:"Wants to be friends", on:"Online", offl:"Offline", none:"No friends yet. Search for a username.", nores:"No users found.", chat:"Chat", invite:"Invite to co-op", send:"Send", msg:"Write a message", remove:"Remove friend", block:"Block", report:"Report", why:"Reason", reasons:["Rude words","Cheating","Bad username","Harassment"], reported:"Report sent.", cancel:"Cancel", random:"Random co-op", randomD:"Play with a random player. Only preset messages.", friendD:"To play with a friend, press Invite to co-op in your friend list.", invites:"Co-op invites", join:"Join", waiting:"Waiting for the second player", leave:"Leave room", day:"Day", yours:"Your problem", theirs:"{n}'s problem", picked:"Has chosen", thinking:"Still thinking", wait:"Your choice is in. Waiting for {n}.", money:"Shared budget", happy:"Shared happiness", away:"{n} disconnected. You can leave.", left:"Room closed. Your partner left.", done:"Co-op complete", lost:"Game Over", again:"Back to lobby", says:["Hi!","Good job!","Save money","Help people first","Wait a moment","GG!"], susp:"Online is locked until {d} after 10 reports. You can still play solo.", banned:"This account is banned for repeated violations.", recheck:"Check again", err:{UNSAFE:"Links and phone numbers cannot be sent.",SLOW_DOWN:"Slow down a little.",NOT_FRIENDS:"You are not friends.",ROOM_GONE:"That room is gone.",NOT_ALLOWED:"Not allowed.",other:"Could not connect. Try again."}, card:"Find friends, chat and play co-op." }
  };
  const L = () => TX[S.lang];
  const cfg = window.ONLINE_CONFIG || {};
  const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js";
  let sb = null, me = null, tab = "friends", friends = [], found = null, invites = [], chat = null, msgs = [], room = null, rs = null, reporting = null, timer = 0, busy = false, note = "", booted = false;

  const ready = () => !!(cfg.url && cfg.key);
  const email = u => u + "@players.presiden.game";
  function lib() {
    if (window.supabase) return Promise.resolve();
    return new Promise((ok, no) => { const s = document.createElement("script"); s.src = LIB; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  }
  async function boot() {
    if (booted || !ready()) return;
    booted = true;
    try {
      await lib(); sb = window.supabase.createClient(cfg.url, cfg.key);
      const { data } = await sb.auth.getSession();
      if (data.session) await loadMe();
      paint(); if (!timer) timer = setInterval(tick, 2500);
    } catch (e) { booted = false; note = L().err.other; paint(); }
  }
  async function rpc(fn, args) {
    const { data, error } = await sb.rpc(fn, args || {});
    if (error) {
      const code = ["BANNED","SUSPENDED","UNSAFE","SLOW_DOWN","NOT_FRIENDS","ROOM_GONE","NOT_ALLOWED"].find(c => error.message.includes(c)) || "other";
      if (code === "BANNED" || code === "SUSPENDED") { room = null; await loadMe(); }
      else if (code === "ROOM_GONE") { room = rs = null; }
      const e = new Error(code); e.code = code; throw e;
    }
    return data;
  }
  async function loadMe() {
    const { data } = await sb.rpc("me", {});
    me = data || null;
    if (me) setBan(me.banned);
  }
  function setBan(on) { store("ps-banned", on ? 1 : null); banScreen(); }
  function banScreen() {
    let x = document.querySelector("#banned");
    if (!load("ps-banned")) { x?.remove(); return; }
    if (!x) { x = document.createElement("div"); x.id = "banned"; document.body.appendChild(x); }
    x.innerHTML = `<div class="card" role="alertdialog"><h2>🚫 Banned</h2><p>${L().banned}</p><button data-o="recheck">${L().recheck}</button></div>`;
  }
  async function refresh() {
    if (!me || me.banned || me.suspended_until) return;
    if (room) {
      rs = await rpc("room_state", { rid: room });
    } else if (chat) msgs = await rpc("get_messages", { target: chat.id });
    else if (tab !== "search") { friends = await rpc("friends_list"); invites = await rpc("room_invites"); }
  }
  async function tick() {
    if (S.view !== "online" || busy || !sb || document.hidden) return;
    busy = true; try { await refresh(); note = ""; } catch (e) { note = L().err[e.code] || ""; } busy = false; paint();
  }

  // ---------- screens ----------
  const person = (p, sub, buttons) => `<div class="card friend"><div class="head">${userPic(p.username)}<div><strong>${esc(p.username)}</strong><br><span class="mute">${sub}</span></div></div><div class="row left">${buttons}</div></div>`;
  const btn = (a, label, v, cls) => `<button data-o="${a}" data-v="${v ?? ""}" class="${cls || ""}">${label}</button>`;
  const reportBox = () => reporting ? `<div class="card offer"><strong>${L().why}: ${esc(reporting.username)}</strong><div class="row left">${L().reasons.map((r, i) => btn("sendreport", r, i)).join("")}${btn("noreport", L().cancel)}</div></div>` : "";
  function auth() {
    const l = L();
    return `<form class="card" data-form="auth"><label>${l.user}<input type="text" id="ou" maxlength="16" autocomplete="username"></label><label>${l.pass}<input type="password" id="op" maxlength="60" autocomplete="current-password"></label><p class="mute">${l.hint}</p><div class="row left"><button type="submit" class="primary">${l.login}</button>${btn("signup", l.reg)}</div></form>`;
  }
  function friendsTab() {
    const l = L();
    return (invites.length ? `<h3>${l.invites}</h3>${invites.map(i => person({ username:i.from }, l.coop, btn("join", l.join, i.id, "primary"))).join("")}` : "") +
      (friends.length ? friends.map((f, i) => person(f, f.state === "friend" ? (f.online ? `<span class="tag ok">● ${l.on}</span>` : `○ ${l.offl}`) : l[f.state],
        f.state === "friend" ? btn("chat", l.chat, i) + btn("invite", l.invite, i, "primary") + btn("remove", l.remove, i) + btn("reportf", l.report, i)
        : f.state === "incoming" ? btn("accept", l.accept, i, "primary") + btn("decline", l.reject, i) + btn("reportf", l.report, i) : btn("remove", l.cancel, i))).join("") : `<p class="mute">${l.none}</p>`);
  }
  function searchTab() {
    const l = L();
    return `<form class="row" data-form="search" style="flex-wrap:nowrap"><input type="text" id="oq" maxlength="16" placeholder="${l.find}" aria-label="${l.find}"><button class="primary">${l.search}</button></form>` +
      (found === null ? "" : found.length ? found.map((p, i) => person(p, "", btn("add", l.add, i, "primary") + btn("blockf", l.block, i) + btn("reports", l.report, i))).join("") : `<p class="mute">${l.nores}</p>`);
  }
  const coopTab = () => { const l = L(); return `<div class="card">${svg(SCENE[6](), "")}<h3>${l.random}</h3><p class="mute">${l.randomD}</p>${btn("random", l.random, "", "primary")}</div><p class="mute">${l.friendD}</p>${btn("solo", l.solo)}`; };
  function chatScreen() {
    const l = L();
    return `${btn("closechat", "← " + l.friends)}<div class="head">${userPic(chat.username)}<h3>${esc(chat.username)}</h3></div><div class="chatbox" id="chatbox">${msgs.map(m => `<div class="bub ${m.mine ? "me" : ""}">${esc(m.body)}</div>`).join("")}</div>
      <form class="row" data-form="chat" style="flex-wrap:nowrap"><input type="text" id="om" maxlength="200" placeholder="${l.msg}" aria-label="${l.msg}" autocomplete="off"><button class="primary">${l.send}</button></form><div class="row left">${btn("blockc", l.block)}${btn("reportc", l.report)}</div>${reportBox()}`;
  }
  function roomScreen() {
    const l = L(), r = rs;
    if (!r) return `<p>…</p>`;
    const name = esc(r.partner || "?");
    if (r.status === "waiting") return `<div class="card" style="text-align:center">${svg(palace(), "")}<div class="loader"></div><h3>${l.waiting}</h3>${btn("leave", l.leave)}</div>`;
    if (r.status === "closed") return `<div class="card"><p>${l.left}</p>${btn("lobby", l.again, "", "primary")}</div>`;
    const meters = `<div class="stats"><div class="stat"><span class="mute">${l.money}</span><b>${zp(r.money)}</b></div><div class="stat"><span class="mute">${l.happy}</span><b>${r.happy}%${r.delta ? ` <span class="tag ${r.delta > 0 ? "ok" : "no"}">${r.delta > 0 ? "+" : ""}${r.delta}</span>` : ""}</b><div class="bar"><b style="width:${r.happy}%;background:${hcol(r.happy)}"></b></div></div></div>`;
    const social = `<div class="card"><div class="head">${userPic(r.partner || "?")}<div><strong>${name}</strong><br><span class="mute">${r.partner_say !== null ? "💬 " + l.says[r.partner_say] : r.partner_picked ? l.picked : l.thinking}</span></div></div><div class="row left">${l.says.map((s, i) => btn("say", s, i)).join("")}</div><div class="row left">${btn("addp", l.add)}${btn("reportp", l.report)}${btn("blockp", l.block)}${btn("leave", l.leave)}</div></div>${reportBox()}`;
    if (r.status === "done") {
      const over = r.money <= 0 || r.happy <= 0;
      return `<div class="card" style="text-align:center">${svg(endPic(over, r.happy), "")}<h2>${over ? l.lost : l.done}</h2>${over ? "" : `<div class="rank">${rank(r.happy, r.money)}</div>`}${meters}${btn("lobby", l.again, "", "primary")}</div>${social}`;
    }
    const crisis = r.event >= 10, ev = EV[r.event], k = li();
    const order = [[0,1,2],[2,0,1],[1,2,0],[2,1,0]][(r.day + r.event) % 4];
    const price = i => (crisis ? [7e5,3e5,0] : [45e4,15e4,-2e5])[i];
    return `<div class="card"><div class="row"><h2>${l.day} ${r.day}/7</h2><span class="tag ok">CO-OP</span></div>${meters}</div>
      ${r.partner_away ? `<div class="warn">${l.away.replace("{n}", name)}</div>` : ""}
      <div class="card">${crisis ? `<div class="alert">${t().crisis}</div>` : ""}${scenePic(r.event, ev[k])}<span class="mute">${l.yours}</span><h2>${ev[k]}</h2>
      ${r.picked ? `<p>${l.wait.replace("{n}", name)}</p><div class="loader"></div>` : order.map(i => `<button class="choice" data-o="choose" data-v="${i}"><span>${ev[2+i][k]}</span><small>${price(i) < 0 ? t().get + " " : ""}${zp(Math.abs(price(i)))}</small></button>`).join("")}</div>
      <div class="card"><span class="mute">${l.theirs.replace("{n}", name)}</span><strong>${EV[r.partner_event][k]}</strong></div>${social}`;
  }
  function html() {
    const l = L(), head = `${btn("menu", "← " + l.back)}<h1>${l.title}</h1>`;
    if (!ready()) return head + `<div class="card">${svg(SCENE[5](), "")}<p>${l.off}</p>${btn("solo", l.solo, "", "primary")}</div>`;
    if (note && !sb) return head + `<div class="warn">${note}</div>${btn("retry", l.recheck)}`;
    if (!me) return head + (note ? `<div class="warn">${note}</div>` : "") + auth() + btn("solo", l.solo);
    if (me.banned) return head + `<div class="warn">${l.banned}</div>`;
    if (me.suspended_until) return head + `<div class="warn">${l.susp.replace("{d}", new Date(me.suspended_until).toLocaleString(S.lang === "id" ? "id-ID" : "en-US"))}</div>${btn("solo", l.solo, "", "primary")}${btn("recheck", l.recheck)}`;
    const msg = note ? `<div class="warn">${note}</div>` : "";
    if (room) return msg + roomScreen();
    if (chat) return msg + chatScreen();
    return head + msg + `<div class="row"><div class="head">${userPic(me.username)}<strong>${esc(me.username)}</strong></div>${btn("signout", l.out)}</div>
      <div class="row left tabs">${["friends","search","coop"].map(x => `<button data-o="tab" data-v="${x}" aria-pressed="${tab === x}">${l[x]}${x === "friends" && (invites.length || friends.some(f => f.state === "incoming")) ? " •" : ""}</button>`).join("")}</div>
      ${tab === "friends" ? friendsTab() : tab === "search" ? searchTab() : coopTab()}${reportBox()}`;
  }
  // repaint only when something changed, and keep what the player is typing
  function paint() {
    banScreen();
    const root = document.querySelector("#online"); if (!root) return;
    const h = `<div class="col narrow">${html()}</div>`;
    if (root.dataset.h === h) return;
    const keep = {}; root.querySelectorAll("input").forEach(i => keep[i.id] = i.value);
    const focus = document.activeElement?.id;
    root.innerHTML = h; root.dataset.h = h;
    for (const id in keep) { const x = document.getElementById(id); if (x) x.value = keep[id]; }
    if (focus) document.getElementById(focus)?.focus();
    const box = document.querySelector("#chatbox"); if (box) box.scrollTop = box.scrollHeight;
  }
  function show() { boot(); paint(); tick(); }

  // ---------- actions ----------
  async function sign(up) {
    const u = document.querySelector("#ou").value.trim().toLowerCase(), p = document.querySelector("#op").value;
    if (!/^[a-z0-9_]{3,16}$/.test(u) || p.length < 6) { note = L().hint; return; }
    const cred = { email: email(u), password: p };
    const { data, error } = up ? await sb.auth.signUp(cred) : await sb.auth.signInWithPassword(cred);
    if (error || !data.session) { note = L().bad + " [" + (error ? error.message : "no session: Confirm email is still ON") + "]"; return; }
    await rpc("register_profile", { name: u }); await loadMe(); note = "";
  }
  async function act(a, v) {
    const f = friends[v], l = L();
    if (a === "menu") { S.view = "menu"; return render(true); }
    if (a === "solo") { S.view = "start"; return render(true); }
    if (a === "retry") { note = ""; return boot(); }
    if (!sb) return;
    if (a === "recheck") { await loadMe(); if (!me) store("ps-banned", null); banScreen(); }
    else if (a === "signup") await sign(true);
    else if (a === "signin") await sign(false);
    else if (a === "signout") { await sb.auth.signOut(); me = room = rs = chat = found = null; friends = []; invites = []; }
    else if (a === "tab") { tab = v; reporting = null; }
    else if (a === "search") found = await rpc("search_users", { q: document.querySelector("#oq").value.trim() });
    else if (a === "add") { await rpc("friend_request", { target: found[v].id }); toast(l.sent); }
    else if (a === "accept" || a === "decline") await rpc("friend_respond", { who: f.id, ok: a === "accept" });
    else if (a === "remove") await rpc("friend_remove", { who: f.id });
    else if (a === "chat") { chat = f; msgs = []; }
    else if (a === "closechat") { chat = null; reporting = null; }
    else if (a === "send") { const x = document.querySelector("#om"); if (x.value.trim()) { await rpc("send_message", { target: chat.id, body: x.value }); x.value = ""; } }
    else if (a === "invite") { room = await rpc("room_create", { friend: f.id }); rs = null; }
    else if (a === "join") { room = await rpc("room_join", { rid: +v }); rs = null; }
    else if (a === "random") { room = await rpc("room_random"); rs = null; }
    else if (a === "choose") { await rpc("room_choose", { rid: room, d: rs.day, k: +v }); beep(600, 800); }
    else if (a === "say") await rpc("room_say", { rid: room, n: +v });
    else if (a === "leave") { await rpc("room_leave", { rid: room }); room = rs = null; }
    else if (a === "lobby") { room = rs = null; }
    else if (a === "addp") { await rpc("friend_request", { target: rs.partner_id }); toast(l.sent); }
    else if (a === "blockf") { await rpc("block_user", { target: found[v].id }); found.splice(v, 1); }
    else if (a === "blockc") { await rpc("block_user", { target: chat.id }); chat = null; }
    else if (a === "blockp") { await rpc("block_user", { target: rs.partner_id }); await rpc("room_leave", { rid: room }); room = rs = null; }
    else if (a === "reportf") reporting = f;
    else if (a === "reports") reporting = found[v];
    else if (a === "reportc") reporting = chat;
    else if (a === "reportp") reporting = { id: rs.partner_id, username: rs.partner };
    else if (a === "noreport") reporting = null;
    else if (a === "sendreport") { await rpc("report_user", { target: reporting.id, reason: TX.en.reasons[v] }); reporting = null; toast(l.reported); }
    await refresh();
  }
  async function run(a, v) {
    // wait for a running poll, so a click is never lost
    for (let i = 0; busy && i < 50; i++) await new Promise(r => setTimeout(r, 100));
    busy = true; note = "";
    try { await act(a, v); } catch (e) { note = L().err[e.code] || L().err.other; }
    busy = false; paint();
  }
  document.addEventListener("click", e => { const el = e.target.closest("[data-o]"); if (el) run(el.dataset.o, el.dataset.v); });
  document.addEventListener("submit", e => { const f = e.target.dataset?.form; if (!f) return; e.preventDefault(); run(f === "auth" ? "signin" : f === "search" ? "search" : "send"); });

  return { show, boot, text: () => L(), lock: banScreen };
})();