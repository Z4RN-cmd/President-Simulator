/* v3.0: kejadian berantai, menteri, pemilu, avatar presiden */

// ---------- kejadian berantai ----------
// [era, nomor masalah asal di era itu, [id,en], pilihan baik, sedang, buruk]
const FOLLOW = [
["now",2,["Murid terluka di tenda darurat","Students hurt in the makeshift tents"],["Rawat murid dan bangun sekolah kokoh","Care for them and build solid schools"],["Perbaiki tendanya","Repair the tents"],["Liburkan sekolah","Close the schools"]],
["now",5,["Desa terisolasi kehabisan makanan","A cut-off village is out of food"],["Bangun jembatan dan kirim pangan","Build a bridge and send food"],["Kirim perahu bantuan","Send supply boats"],["Suruh warga memutar jauh","Tell them to take the long way"]],
["now",3,["Wabah flu menjadi epidemi","The flu is now an epidemic"],["Vaksin gratis untuk semua","Free vaccines for all"],["Vaksin untuk lansia saja","Vaccinate the elderly only"],["Tunggu reda sendiri","Wait for it to pass"]],
["now",7,["Korupsi baru yang lebih besar","A bigger corruption case"],["Bentuk badan antikorupsi","Create an anti-corruption agency"],["Ganti beberapa pejabat","Replace a few officials"],["Diam saja","Stay silent"]],
["now",9,["Harga pangan melonjak","Food prices are soaring"],["Bantu petani tanam ulang","Help farmers replant"],["Impor sementara","Import for now"],["Batasi pembelian","Limit purchases"]],
["now",0,["Penyakit menyebar setelah banjir","Disease spreads after the flood"],["Air bersih dan posko kesehatan","Clean water and health posts"],["Bagikan obat","Hand out medicine"],["Minta warga bertahan","Ask people to endure"]],
["past",1,["Pengungsi tidur di jalan","Refugees are sleeping in the streets"],["Bangun rumah sementara","Build temporary homes"],["Bagikan selimut","Hand out blankets"],["Usir dari kota","Move them out of town"]],
["past",5,["Penyakit merebak di barak","Sickness spreads in the barracks"],["Kirim dokter dan obat","Send doctors and medicine"],["Pisahkan yang sakit","Isolate the sick"],["Rahasiakan","Keep it secret"]],
["past",7,["Pasar gelap menguasai kota","The black market rules the city"],["Bersihkan dan bagikan jatah adil","Clean it up and ration fairly"],["Razia sebagian pasar","Raid some markets"],["Biarkan saja","Let it be"]],
["future",1,["Warga kubah sesak napas","Dome residents can barely breathe"],["Ganti panel dan kirim oksigen","Replace panels and send oxygen"],["Bagikan tabung","Hand out tanks"],["Kunci sektornya","Seal off the sector"]],
["future",7,["Identitas warga dicuri","Citizens' identities are stolen"],["Amankan data dan ganti rugi","Secure the data and pay back"],["Minta warga ganti sandi","Ask people to change passwords"],["Bantah beritanya","Deny the news"]],
["future",5,["Warga lupa siapa presidennya","People forget who the president is"],["Sebarkan penawar memori","Spread a memory cure"],["Pasang poster di mana-mana","Put up posters everywhere"],["Manfaatkan untuk pemilu","Use it for the election"]]
];
// keputusan baik yang berbuah beberapa hari kemudian
const REWARD = {
"now:2":["Murid-murid juara lomba. Rakyat bangga!","Students won a contest. People are proud!",4,0],
"now:4":["Guru mengajar lebih semangat.","Teachers are teaching with new energy.",4,0],
"now:6":["Lulusan pelatihan bekerja. Pajak naik!","Trainees found work. Tax income is up!",2,4e5],
"now:8":["Rumah tahan gempa menyelamatkan warga.","The quake-proof homes saved lives.",5,0],
"past:3":["Pabrik berjalan penuh lagi.","The factories are at full speed again.",2,4e5],
"future:6":["Panen bulan melimpah!","The moon harvest is huge!",3,3e5]
};
const Chain = {
  map: {},   // nomor EV asal -> nomor EV lanjutan
  src: {},   // nomor EV -> "era:nomor"
  init() {
    for (const era of ["now", "past", "future"]) [...POOL[era][0]].forEach((ev, n) => this.src[ev] = era + ":" + n);
    for (const [era, n, a, b, c, d] of FOLLOW) {
      const from = POOL[era][0][n], i = EV.length;
      EV.push([a[0], a[1], b, c, d]);
      SCENE[i] = () => SCENE[from]();
      this.map[from] = i;
    }
  },
  after(ev, k) {
    if (S.lv === 3) return;
    const to = this.map[ev];
    if (to !== undefined && (k === 2 || (k === 1 && Math.random() < .35))) S.queue.push({ day: S.day + 2, ev: to, from: S.day });
    const r = REWARD[this.src[ev]];
    if (r && k === 0) S.queue.push({ day: S.day + 2, reward: this.src[ev] });
  },
  today() {
    const rest = [];
    for (const q of S.queue) {
      if (q.day > S.day) { rest.push(q); continue; }
      if (q.reward) {
        const [id, en, h, m] = REWARD[q.reward];
        S.happy = Math.min(100, S.happy + h); S.hist[S.hist.length - 1] = S.happy;
        if (m) money(li() ? "Result" : "Hasil kebijakan", m);
        setTimeout(() => toast("🌱 " + (li() ? en : id)), 1500);
      } else if (CRISIS.has(S.deck[S.day - 1])) rest.push(q);        // tunggu hari tanpa krisis
      else { S.deck[S.day - 1] = q.ev; S.why[S.day] = q.from; }
    }
    S.queue = rest;
  },
  note() {
    const d = S.why?.[S.day];
    return d ? `<div class="warn">🔗 ${li() ? `A result of your decision on day ${d}` : `Akibat keputusanmu pada hari ${d}`}</div>` : "";
  }
};

// ---------- menteri ----------
const MINISTERS = [
  { face: 1012, name: ["Menteri Keuangan", "Finance Minister"], good: ["Pajak +120.000 ZP per hari", "+120,000 ZP tax per day"], bad: ["Kebahagiaan -1 tiap 3 hari", "-1 happiness every 3 days"] },
  { face: 2121, name: ["Menteri Sosial", "Social Minister"], good: ["Kebahagiaan +1 tiap 2 hari", "+1 happiness every 2 days"], bad: ["Biaya 80.000 ZP per hari", "Costs 80,000 ZP per day"] },
  { face: 3200, name: ["Menteri Pertahanan", "Defense Minister"], good: ["Biaya krisis -30%", "Crisis costs -30%"], bad: ["Biaya 60.000 ZP per hari", "Costs 60,000 ZP per day"] },
  { face: 4031, name: ["Menteri Luar Negeri", "Foreign Minister"], good: ["Bantuan tetangga +50%", "Neighbor aid +50%"], bad: ["Biaya 50.000 ZP per hari", "Costs 50,000 ZP per day"] },
  { face: 5102, name: ["Juru Bicara", "Spokesperson"], good: ["Keputusan buruk -2 lebih ringan... setengahnya", "Bad decisions hurt half as much"], bad: ["Keputusan terbaik 10% lebih mahal", "Best decisions cost 10% more"] },
  { face: 1213, name: ["Menteri Siber", "Cyber Minister"], good: ["Penipuan tidak bisa mengambil uang", "Scams cannot take money"], bad: ["Biaya 50.000 ZP per hari", "Costs 50,000 ZP per day"] }
];
MINISTERS[4].good = ["Keputusan buruk hanya terasa setengah", "Bad decisions hurt half as much"];
const Min = {
  has: i => (S.min || []).includes(i),
  toggle(i) { S.min = this.has(i) ? S.min.filter(x => x !== i) : [...(S.min || []), i].slice(-2); },
  daily: () => (Min.has(0) ? 12e4 : 0) - (Min.has(1) ? 8e4 : 0) - (Min.has(2) ? 6e4 : 0) - (Min.has(3) ? 5e4 : 0) - (Min.has(5) ? 5e4 : 0),
  cost: (b, k, crisis) => Math.round(b > 0 ? b * (crisis && Min.has(2) ? .7 : 1) * (k === 0 && Min.has(4) ? 1.1 : 1) : b),
  happy(d, k) {
    if (Min.has(4) && k === 2 && d < 0) d = Math.round(d / 2);
    return d + (Min.has(0) && S.day % 3 === 0 ? -1 : 0) + (Min.has(1) && S.day % 2 === 0 ? 1 : 0);
  },
  cards: () => `<strong>${li() ? "Choose up to 2 ministers" : "Pilih maksimal 2 menteri"}</strong><div class="ministers">${MINISTERS.map((m, i) =>
    `<button data-a="min" data-v="${i}" aria-pressed="${Min.has(i)}">${Avatar.pic(m.face)}<span><b>${m.name[li()]}</b><small>＋ ${m.good[li()]}</small><small>－ ${m.bad[li()]}</small></span></button>`).join("")}</div>`
};

// ---------- pemilu ----------
const Election = {
  can: () => !S.report.over && S.lv !== 3 && S.lv !== 4 && S.term === 1,
  run() {
    if (!this.can() || S.vote) return;
    const pct = Math.max(5, Math.min(95, Math.round(S.happy * .75 + avg() * .25 - 10 + (S.money > 5e6 ? 6 : S.money < 1e6 ? -8 : 0) + rnd(9) - 4)));
    S.vote = { pct, won: pct >= 50 };
  },
  card() {
    if (S.vote) {
      const { pct, won } = S.vote, l = li();
      return `<div class="card vote"><h3>🗳 ${l ? "Election result" : "Hasil pemilu"}</h3>
        <div class="row"><span>${esc(S.name)}</span><strong>${pct}%</strong></div><div class="bar grow"><b style="width:${pct}%;background:var(--good)"></b></div>
        <div class="row"><span>${l ? "Opponent" : "Lawan"}</span><strong>${100 - pct}%</strong></div><div class="bar grow"><b style="width:${100 - pct}%;background:var(--bad)"></b></div>
        <p><strong>${won ? (l ? "You won! A second term awaits." : "Kamu menang! Periode kedua menunggu.") : (l ? "You lost. Thank you for serving." : "Kamu kalah. Terima kasih sudah mengabdi.")}</strong></p>
        ${won ? `<p class="mute">${l ? "Term 2: costs are higher and crises come more often." : "Periode 2: biaya naik dan krisis lebih sering."}</p><button class="primary" data-a="term2">${l ? "Start term 2" : "Mulai periode 2"}</button>` : ""}</div>`;
    }
    return this.can() ? `<button class="primary" data-a="vote">🗳 ${li() ? "Run for a second term" : "Ikut pemilu untuk periode kedua"}</button>` : "";
  },
  next() {
    if (!S.vote?.won) return;
    Object.assign(S, { term: 2, day: 1, vote: null, report: null, log: [], queue: [], why: {}, askDay: 0, asked: {}, happy: Math.min(S.happy, 70), view: "day" });
    S.hist = [S.happy]; S.mh = [S.money]; S.deck = buildDeck();
    newDay();
  }
};

// ---------- avatar presiden dan bendera ----------
// kode angka: warna kulit, rambut, model, baju, bendera
const Avatar = {
  SKIN: ["#f1c7a0", "#d29064", "#9c6644"], HAIR: ["#2a1d16", "#8a4b22", "#161616", "#e0b040", "#c9c9c9"],
  SHIRT: ["#2f5d8a", "#a63a3a", "#2f7d5a", "#3a3a44", "#7b4b94", "#d98a2b"],
  FLAG: [["#0f9b76", "#f2c14e"], ["#d8202f", "#ffffff"], ["#2b6cb0", "#ffffff"], ["#1d1d2b", "#e0b040"], ["#7b4b94", "#38e8ff"], ["#e07a2f", "#2f7d5a"]],
  parts(code) { const d = n => Math.floor(code / 10 ** n) % 10; return { skin: d(0) % 3, hair: d(1) % 5, style: d(2) % 3, shirt: d(3) % 6, flag: d(4) % 6 }; },
  get code() { return PR.av || 0; },
  set(k, v) { const p = this.parts(this.code); p[k] = v; PR.av = p.skin + 10 * p.hair + 100 * p.style + 1000 * p.shirt + 10000 * p.flag; store("ps-pref", PR); },
  hairPath: (x, y, r, style) => style === 1 ? `M${x - r} ${y + r * .4}q-${r * .3} -${r * 2} ${r} -${r * 1.7}q${r * 1.3} -${r * .2} ${r} ${r * 1.7}q-${r * .3} -${r} -${r} -${r * 1.1}q-${r * .7} ${r * .1} -${r} ${r * 1.1}z`
    : style === 2 ? `M${x - r} ${y - r * .2}l${r * .3} -${r * 1.3}l${r * .4} ${r * .5}l${r * .4} -${r * .8}l${r * .4} ${r * .7}l${r * .4} -${r * .4}l${r * .1} ${r * 1.3}q-${r} -${r * .8} -${r * 2} 0z`
    : `M${x - r} ${y}q0 -${r * 1.2} ${r} -${r * 1.1}q${r} 0 ${r} ${r * 1.1}q-${r * .5} -${r * .7} -${r} -${r * .5}q-${r * .5} ${r * .3} -${r} ${r * .5}z`,
  pic(code) {
    const p = this.parts(code), bg = this.FLAG[p.flag][0];
    return `<svg class="upic" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill="${bg}"/><path d="M8 39q2-12 14-12t14 12q-14 9-28 0Z" fill="${this.SHIRT[p.shirt]}" stroke="#fff" stroke-width="1.5"/><circle cx="22" cy="20" r="10" fill="${this.SKIN[p.skin]}"/><path d="${this.hairPath(22, 19, 11, p.style)}" fill="${this.HAIR[p.hair]}"/><circle cx="18" cy="21" r="1.6" fill="#222"/><circle cx="26" cy="21" r="1.6" fill="#222"/><path d="M19 25q3 3 6 0" fill="none" stroke="#5a2a1e" stroke-width="1.4"/></svg>`;
  },
  editor() {
    const p = this.parts(this.code), l = li();
    const row = (k, label, list, paint) => `<div class="row"><span class="mute">${label}</span><div class="row left swatches">${list.map((v, i) => `<button data-a="av" data-v="${k}:${i}" aria-pressed="${p[k] === i}" aria-label="${label} ${i + 1}" ${paint ? `style="background:${paint(v)}"` : ""}>${paint ? "" : v}</button>`).join("")}</div></div>`;
    return `<details class="card" ${this.open ? "open" : ""}><summary data-a="avopen"><span class="head">${this.pic(this.code)}<strong>${l ? "Your president and flag" : "Presiden dan benderamu"}</strong></span></summary>
      ${svg(palace(), "")}${row("skin", l ? "Skin" : "Kulit", this.SKIN, v => v)}${row("hair", l ? "Hair color" : "Warna rambut", this.HAIR, v => v)}${row("style", l ? "Hair style" : "Model rambut", ["1", "2", "3"])}${row("shirt", l ? "Clothes" : "Baju", this.SHIRT, v => v)}${row("flag", l ? "Flag" : "Bendera", this.FLAG, f => `linear-gradient(${f[0]} 50%,${f[1]} 50%)`)}</details>`;
  }
};
