const T={
id:{title:"Simulator Presiden",intro:"Bertahanlah 7 hari sebagai presiden. Jaga rakyat tetap bahagia dan anggaran tetap aman.",pname:"Nama presiden",country:"Nama negara",level:"Tingkat kesulitan",lv:["Mudah","Normal","Sulit"],start:"Mulai menjabat",setup:"Buat 3 program negara",setupHint:"Beri nama dan pilih anggaran harian. Terlalu rendah berbahaya, terlalu tinggi juga berbahaya.",cat:["Program Pendidikan","Program Makanan","Program Bantuan"],def:["Sekolah Cerdas","Makan Bergizi","Bantuan Rakyat"],prog:"Nama program",perday:"ZP per hari",low:"Terlalu rendah, bahaya!",ok:"Anggaran pas",high:"Terlalu tinggi, bahaya!",go:"Resmikan program",day:"Hari",pres:"Presiden",treasury:"Anggaran negara",income:"Pajak masuk per hari",spend:"Biaya program per hari",news:"Masalah hari ini",pick:"Pilih satu keputusan.",free:"Gratis",get:"Dapat",end:"Akhiri hari",need:"Pilih keputusan dulu",report:"Laporan hari",incomeR:"Pajak",progR:"Program",decR:"Keputusan",left:"Sisa anggaran",check:"Buka HP untuk melihat reaksi rakyat.",next:"Lanjut ke hari berikutnya",finish:"Lihat hasil akhir",phone:"Buka HP",app:"Suara Rakyat",close:"Tutup HP",back:"Kembali",happy:"Kebahagiaan rakyat",voices:"Komentar warga",history:"Riwayat harian",result:"Masa jabatan 7 hari selesai",rankMsg:{"A+":"Luar biasa! Rakyat senang dan kas negara kuat.",A:"Rakyat sangat senang. Kas bisa lebih hemat untuk A+.",B:"Presiden yang baik. Sedikit lagi menuju A.",C:"Cukup, tapi rakyat masih punya banyak keluhan.",D:"Rakyat kecewa. Coba strategi lain."},broke:"Negara bangkrut! Anggaran habis.",riot:"Demo besar! Rakyat memaksa kamu turun.",over:"Game Over",again:"Main lagi",rules:"Aturan rank",rl:["A+ : kebahagiaan di atas 85 dan anggaran di atas 5 juta ZP","A : kebahagiaan di atas 85","B : kebahagiaan 80 sampai 85","C : kebahagiaan 70 sampai di bawah 80","D : kebahagiaan di bawah 70","Kebahagiaan menentukan rank. Uang menentukan bonus A+.","Game over jika anggaran habis atau kebahagiaan di bawah 40."],
good:["Program {p} sangat membantu keluarga saya!","Terima kasih, {n}! {p} berjalan baik."],bad:["{p} hampir tidak ada dananya. Kami kesulitan!","Kenapa {p} diabaikan?"],waste:["Dana {p} kebanyakan, banyak yang dikorupsi!","Harga-harga naik gara-gara {p} boros."],dec:["Keputusan presiden tadi tepat sekali!","Lumayan, tapi belum cukup.","Kami kecewa dengan keputusan tadi!"],maker:"Program Maker",makerHint:"Program bersifat opsional. Anggaran pas menambah kebahagiaan tiap hari. Terlalu rendah atau terlalu tinggi berbahaya.",make:"Buat program",stop:"Hentikan program",running:"Berjalan",none:"Belum ada program. Buka HP, lalu Program Maker kalau mau membuatnya.",mine:"Programmu",wait:"Kami menunggu kerja nyata presiden {n}."},
en:{title:"President Simulator",intro:"Survive 7 days as president. Keep your people happy and your budget safe.",pname:"President's name",country:"Country name",level:"Difficulty",lv:["Easy","Normal","Hard"],start:"Take office",setup:"Create 3 national programs",setupHint:"Name each one and set a daily budget. Too low is dangerous, and so is too high.",cat:["Education Program","Food Program","Aid Program"],def:["Smart Schools","Healthy Meals","People's Aid"],prog:"Program name",perday:"ZP per day",low:"Too low, danger!",ok:"Budget is right",high:"Too high, danger!",go:"Launch programs",day:"Day",pres:"President",treasury:"National budget",income:"Daily tax income",spend:"Daily program cost",news:"Today's problem",pick:"Choose one decision.",free:"Free",get:"Gain",end:"End the day",need:"Choose a decision first",report:"Report for day",incomeR:"Tax",progR:"Programs",decR:"Decision",left:"Budget left",check:"Open your phone to see how people reacted.",next:"Go to next day",finish:"See final result",phone:"Open phone",app:"People's Voice",close:"Close phone",back:"Back",happy:"Public happiness",voices:"Citizen comments",history:"Daily history",result:"Your 7-day term is over",rankMsg:{"A+":"Outstanding! Happy people and a strong treasury.",A:"People are very happy. Save more money for A+.",B:"A good president. A little more for an A.",C:"Okay, but people still have many complaints.",D:"People are disappointed. Try another strategy."},broke:"The country is bankrupt! The budget ran out.",riot:"Mass protests! The people forced you out.",over:"Game Over",again:"Play again",rules:"Rank rules",rl:["A+ : happiness above 85 and budget above 5 million ZP","A : happiness above 85","B : happiness 80 to 85","C : happiness 70 to under 80","D : happiness under 70","Happiness decides your rank. Money decides the A+ bonus.","Game over if the budget runs out or happiness drops below 40."],
good:["{p} really helps my family!","Thank you, {n}! {p} works well."],bad:["{p} has almost no money. We are struggling!","Why is {p} being ignored?"],waste:["{p} gets too much money and it is being stolen!","Prices are rising because {p} wastes money."],dec:["The president's last decision was spot on!","It's something, but not enough.","We are upset about that decision!"],maker:"Program Maker",makerHint:"Programs are optional. A good budget raises happiness every day. Too low or too high is dangerous.",make:"Create program",stop:"Stop program",running:"Running",none:"No programs yet. Open your phone, then Program Maker, if you want one.",mine:"Your programs",wait:"We are waiting for President {n} to deliver."}};
// [id title, en title, [good,id,en], [medium], [bad]]
const EV=[
["Banjir merendam desa","Floods hit the villages",["Kirim tim penyelamat dan bangun ulang rumah","Send rescuers and rebuild homes"],["Bagikan paket darurat","Hand out emergency kits"],["Tunggu air surut sendiri","Wait for the water to drop"]],
["Harga beras naik","Rice prices are soaring",["Gelar pasar murah nasional","Open cheap markets nationwide"],["Subsidi di kota besar saja","Subsidize big cities only"],["Bilang ke rakyat agar berhemat","Tell people to eat less rice"]],
["Atap sekolah roboh","A school roof collapsed",["Perbaiki semua sekolah tua","Repair every old school"],["Perbaiki sekolah itu saja","Repair only that school"],["Suruh murid belajar di tenda","Make students study in tents"]],
["Wabah flu menyebar","A flu outbreak spreads",["Obat dan klinik gratis","Free medicine and clinics"],["Kampanye cuci tangan","Run a hand-washing campaign"],["Anggap bukan masalah","Say it is no big deal"]],
["Guru meminta kenaikan gaji","Teachers ask for a raise",["Naikkan gaji guru","Raise teacher salaries"],["Beri bonus sekali saja","Give a one-time bonus"],["Tolak permintaan","Reject the request"]],
["Jembatan utama rusak","The main bridge is broken",["Bangun jembatan baru yang kuat","Build a strong new bridge"],["Tambal yang rusak","Patch the damage"],["Tutup jembatan tanpa solusi","Close it with no plan"]],
["Banyak orang kehilangan pekerjaan","Many people lost their jobs",["Buka pelatihan dan lapangan kerja","Fund training and new jobs"],["Bagikan bantuan tunai kecil","Give small cash aid"],["Minta mereka cari sendiri","Tell them to figure it out"]],
["Pejabat ketahuan korupsi","An official is caught stealing",["Pecat, adili, dan audit semua","Fire, prosecute and audit all"],["Beri teguran resmi","Issue a formal warning"],["Tutupi beritanya","Cover up the news"]],
["Gempa mengguncang kota","An earthquake hits a city",["Bangun rumah tahan gempa","Build quake-safe homes"],["Dirikan tenda dan dapur umum","Set up tents and kitchens"],["Hanya kirim ucapan duka","Only send condolences"]],
["Petani gagal panen","Farmers lost their harvest",["Beri pupuk, bibit, dan ganti rugi","Give seeds, fertilizer and payouts"],["Beri pinjaman murah","Offer cheap loans"],["Impor saja, biarkan petani","Just import food"]]];











const SCENE=[
()=>sky("#8ea6b8","#6a8f5a")+house(50,72,60)+house(200,82,55)+R(0,100,320,50,"#4a90c2")+P("M0 102q20-10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0","none","#d6eef8",3)+man(158,96,"#e07a2f","sad")+P("M40 10l-6 16M100 6l-6 16M170 14l-6 16M240 6l-6 16M290 18l-6 16","none","#fff",2),
()=>sky("#f5d9a8","#c89a62")+[30,75,52].map((x,i)=>R(x,[88,88,58][i],42,40,"#e9dcc0",12)+P(`M${x+8} ${[100,100,70][i]}h26`,"none","#a98c58",3)).join("")+P("M180 110V40M162 58l18-20 18 20","none","#c0392b",10)+man(250,94,"#6a5acd","sad"),
()=>sky()+R(60,70,190,54,"#f0e0bd")+P("M50 70L100 36L150 66Z","#a8462f")+P("M165 72l20-22 75 24-6 12Z","#a8462f")+[80,120,190,215].map(x=>R(x,82,18,18,"#5b93b8")).join("")+R(145,92,28,32,"#6b4a32")+P("M150 40l8 16M170 30l-4 14M185 38l6 10","none","#6b4a32",6)+man(35,104,"#d9534f","sad")+man(285,104,"#2f8f6b","sad"),
()=>sky("#cfe3d6","#9bbf9a")+[[60,40,16],[260,50,20],[215,25,11]].map(([x,y,r])=>C(x,y,r,"#77b255")+[0,45,90,135].map(a=>P(`M${x-r-6} ${y}h${2*r+12}`,"none","#77b255",3).replace("/>",` transform="rotate(${a} ${x} ${y})"/>`)).join("")).join("")+man(140,92,"#eee","sad")+R(133,87,14,8,"#8fd0e8",2)+man(195,92,"#c77dba","sad"),
()=>sky("#f4ead5","#b88b5e")+R(40,20,150,80,"#2f5d46",4)+P("M58 44h60M58 60h90M58 76h45","none","#e8f0e8",4)+man(230,86,"#3b6ea5")+R(250,88,46,30,"#c8962e",4)+`<text x="273" y="109" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">ZP</text>`,
()=>sky()+R(0,108,320,42,"#4a90c2")+R(0,82,120,14,"#8a6a4a")+R(205,82,115,14,"#8a6a4a")+P("M120 82l26 34M205 82l-20 38","none","#8a6a4a",10)+[20,70,240,295].map(x=>R(x,96,12,40,"#6d533a")).join("")+man(90,46,"#d9534f","sad")+man(240,46,"#e0a02f","sad"),
()=>sky("#d5d9e0","#8f9499")+R(30,30,90,82,"#7d8ea3")+[42,66,90].map(x=>[42,66].map(y=>R(x,y,16,14,"#dfe8f2")).join("")).join("")+R(47,90,56,16,"#c0392b")+P("M57 98h36","none","#fff",4)+man(170,92,"#556","sad")+man(215,92,"#865","sad")+man(260,92,"#476","sad"),
()=>sky("#3c3f55","#5d4a3a")+man(160,82,"#222a44")+R(148,72,24,6,"#111")+C(215,100,24,"#b08d57")+P("M205 76l10 10 10-10","none","#6b5330",6)+`<text x="215" y="107" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">ZP</text>`+C(75,55,24,"#dff4ff55")+P("M93 73l20 20","none","#eee",8)+P("M75 31a24 24 0 1 0 .1 0","none","#eee",5),
()=>sky("#e6c9a8","#a8825c")+`<g transform="rotate(-9 85 100)">${house(55,72,60)}</g><g transform="rotate(12 235 100)">${house(205,72,60)}</g>`+P("M150 112l12 10-10 9 14 11-6 8","none","#3a2a1d",5)+P("M130 40l10-8 10 8 10-8 10 8","none","#a8462f",4)+man(165,70,"#2f8f6b","sad"),
()=>sky("#ffd59a","#a97b45")+C(265,35,24,"#ff8a3d")+Array.from({length:11},(_,i)=>P(`M${18+i*19} 140q2-22 14-28m-12 14l-10-8`,"none","#8a6a2a",3)).join("")+man(150,80,"#8a4b32","sad")+P("M128 66q22-18 44 0Z","#d9b56c")];
const face=h=>{const c=h>85?"#59c27a":h>=70?"#f2c14e":"#ee6a5f",m=h>85?"M13 26q9 10 18 0":h>=70?"M14 29h16":"M13 33q9-10 18 0";return svg(C(22,22,21,c)+C(15,17,3,"#222")+C(29,17,3,"#222")+P(m,"none","#222",3),"","", "0 0 44 44")};
const CAT=["#3b6ea5","#d9822b","#c2456b"];
const catIcon=i=>svg(R(0,0,44,44,CAT[i],10)+[P("M9 13q7-3 13 2q6-5 13-2v19q-7-3-13 2q-6-5-13-2Z","#fff")+P("M22 15v19","none",CAT[0],2),P("M8 24h28q-2 12-14 12T8 24Z","#fff")+P("M17 18q-3-4 0-8M26 18q-3-4 0-8","none","#fff",2.5),P("M22 35C4 23 10 9 22 17c12-8 18 6 0 18Z","#fff")][i],"","icon","0 0 44 44");
const appIcon=k=>svg(k==="app"?R(0,0,64,64,"#0f8a68",15)+C(22,24,8,"#fff")+P("M10 50q2-16 12-16t12 16Z","#fff")+R(34,10,23,17,"#f2c14e",6)+P("M40 26l-3 8 10-8Z","#f2c14e"):R(0,0,64,64,"#5a55c9",15)+R(15,12,34,42,"#fff",5)+R(24,8,16,9,"#f2c14e",3)+P("M22 27l3 3 6-6M22 41l3 3 6-6M36 29h7M36 43h7","none","#5a55c9",3),"","","0 0 64 64");
const deskIcon=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10h20M4 10v10M20 10v10M4 15h16M9 10V6h6v4"/></svg>`;
const phoneIcon=svg(R(5,1,14,22,"currentColor",3)+R(7,4,10,14,"var(--accent)")+C(12,21,1.3,"var(--accent)"),"","","0 0 24 24").replace("<svg",'<svg width="20" height="20"');
const reportPic=()=>sky("#dbeee6","#8fbf9f")+[[80,6],[130,4],[180,8]].map(([x,n])=>Array.from({length:n},(_,i)=>`<ellipse cx="${x}" cy="${120-i*9}" rx="22" ry="7" fill="#f2c14e" stroke="#a87408" stroke-width="2"/>`).join("")).join("")+president(245,88);
const endPic=(over,h)=>over?sky("#e8b4a0","#7b6a62")+[40,95,150,205,260].map((x,i)=>man(x,96,["#c0392b","#34495e","#8e5a2d","#2f6f5f","#7b4b94"][i],"sad")+P(`M${x+14} 108V52`,"none","#6b4a32",4)+R(x-4,32,36,24,"#fff",3)+P(`M${x+6} 37l16 14M${x+22} 37l-16 14`,"none","#c0392b",4)).join(""):sky("#bfe3f2","#7fb865")+P("M135 30h50v24q0 26-25 30q-25-4-25-30Z","#f2c14e")+P("M135 38h-16q0 24 22 28M185 38h16q0 24-22 28","none","#f2c14e",6)+R(153,82,14,20,"#c8962e")+R(135,100,50,12,"#7a4e2d",3)+[50,90,230,270].map((x,i)=>man(x,96,CAT[i%3],h>=70?"happy":"sad")).join("");











Object.assign(T.id,{cont:"Lanjutkan permainan",best:"Rekor terbaik",stats:"Grafik",bank:"Kas Negara",press:"Berita",tax:"Pajak",adv:"Penasihat",ach:"Prestasi",set:"Pengaturan",help:"Panduan",theme:"Tampilan",themes:["Otomatis","Terang","Gelap"],sound:"Suara",text:"Ukuran teks",sizes:["Normal","Besar"],on:"Nyala",off:"Mati",language:"Bahasa",restart:"Mulai ulang",sure:"Tekan lagi untuk yakin",saved:"Permainan tersimpan otomatis di perangkat ini.",after:"Perkiraan kas setelah hari ini",taxes:["Rendah","Normal","Tinggi"],taxHint:"Pajak rendah membuat rakyat senang tetapi kas berkurang. Pajak tinggi sebaliknya.",perDayH:"kebahagiaan per hari",target:"Target",chartH:"Kebahagiaan per hari",chartM:"Kas negara per hari (juta ZP)",nodata:"Grafik muncul setelah hari pertama selesai.",ledger:"Catatan keuangan",empty:"Belum ada apa-apa di sini.",headline:"Presiden {n} memutuskan",achNew:"Prestasi terbuka",total:"Total masuk",out:"Total keluar",tips:"Saran hari ini",tipBad:"Anggaran {p} tidak aman. Perbaiki di Program Maker.",tipNone:"Belum ada program. Program dengan anggaran pas menambah kebahagiaan setiap hari.",tipMore:"Masih ada jenis program yang belum dibuat.",tipPoor:"Kas menipis. Hentikan program mahal atau naikkan pajak.",tipRich:"Kas masih di atas 5 juta, bagus untuk mengejar A+.",tipUnder:"Kas di bawah 5 juta. Berhemat jika mau A+.",tipSad:"Rakyat kurang senang. Pilih keputusan yang membantu mereka.",tipHappy:"Rakyat senang. Pertahankan di atas 85.",helps:["Selesaikan satu masalah setiap hari selama 7 hari.","Kebahagiaan hanya terlihat di HP, lewat Suara Rakyat dan Grafik.","Program bersifat opsional dan dibuat di Program Maker.","Keyboard: 1, 2, 3 memilih keputusan. Enter lanjut. P membuka HP. Esc menutup."],achs:[["Anti Korupsi","Adili pejabat korup"],["Negara Lengkap","Jalankan 3 program sekaligus"],["Sultan","Kas tembus 8 juta ZP"],["Kesayangan Rakyat","Kebahagiaan 100%"],["Presiden Teladan","Raih rank A+"],["Ahli Krisis","Menang di tingkat Sulit"]]});
Object.assign(T.en,{cont:"Continue game",best:"Best record",stats:"Charts",bank:"Treasury",press:"News",tax:"Taxes",adv:"Advisor",ach:"Awards",set:"Settings",help:"Guide",theme:"Appearance",themes:["Auto","Light","Dark"],sound:"Sound",text:"Text size",sizes:["Normal","Large"],on:"On",off:"Off",language:"Language",restart:"Restart",sure:"Tap again to confirm",saved:"Your game saves automatically on this device.",after:"Expected budget after today",taxes:["Low","Normal","High"],taxHint:"Low tax pleases people but shrinks the budget. High tax does the opposite.",perDayH:"happiness per day",target:"Target",chartH:"Happiness by day",chartM:"National budget by day (million ZP)",nodata:"Charts appear after your first day.",ledger:"Money log",empty:"Nothing here yet.",headline:"President {n} decides",achNew:"Award unlocked",total:"Total in",out:"Total out",tips:"Today's advice",tipBad:"The {p} budget is unsafe. Fix it in Program Maker.",tipNone:"No programs yet. A well-funded program raises happiness every day.",tipMore:"Some program types are still missing.",tipPoor:"Money is running low. Stop costly programs or raise taxes.",tipRich:"Budget is above 5 million, good for an A+.",tipUnder:"Budget is under 5 million. Save if you want A+.",tipSad:"People are not happy enough. Choose decisions that help them.",tipHappy:"People are happy. Keep it above 85.",helps:["Solve one problem a day for 7 days.","Happiness shows only on the phone, in People's Voice and Charts.","Programs are optional and made in Program Maker.","Keyboard: 1, 2, 3 choose. Enter continues. P opens the phone. Esc closes."],achs:[["Clean Government","Prosecute a corrupt official"],["Full Service","Run 3 programs at once"],["Tycoon","Reach 8 million ZP"],["Beloved","Reach 100% happiness"],["Model President","Get an A+ rank"],["Crisis Expert","Win on Hard"]]});

const LV=[{days:5,money:6e6,inc:1e6,happy:66,lo:2e5,hi:55e4,drift:0},{days:7,money:65e5,inc:95e4,happy:54,lo:25e4,hi:5e5,drift:0},{days:14,money:75e5,inc:95e4,happy:55,lo:28e4,hi:45e4,drift:-3},{days:Infinity,money:1e7,inc:11e5,happy:65,lo:25e4,hi:5e5,drift:0},{days:Infinity,money:75e5,inc:95e4,happy:55,lo:28e4,hi:45e4,drift:-3},{days:7,money:65e5,inc:95e4,happy:54,lo:25e4,hi:5e5,drift:0}];
const TAX=[{m:-25e4,h:1},{m:0,h:0},{m:25e4,h:-2}];
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const PR=Object.assign({theme:0,sound:true,big:false,best:null,ach:[],music:true,track:0,vol:60,quick:false,tut:false,bestDays:0},load("ps-pref"));
function fresh(lang,era="now"){return{era,lang,view:"menu",cdays:10,ccrisis:true,name:"",country:"",lv:1,day:1,money:0,happy:0,tax:1,prog:[0,1,2].map(()=>({name:"",budget:3e5,on:false})),deck:[],order:[],choice:null,last:null,hist:[],mh:[],log:[],unread:0,report:null,rel:[50,50,50],offer:null,askDay:0,asked:{},scams:[],extra:[],seed:Math.floor(Math.random()*4),queue:[],why:{},min:[],term:1,vote:null}}
let saved=window.claude?.hot?.data?.S4||load("ps-save4");
let S=fresh(saved?.lang||"id"),phone=null,picked=false,arm=false,timer,room=null;
window.claude?.hot?.snapshot?.(()=>({S4:S}));
const clone=o=>JSON.parse(JSON.stringify(o));
if(saved)saved=clone(saved);
const origTheme=document.documentElement.getAttribute?.("data-theme");
const $=s=>document.querySelector(s),t=()=>T[S.lang],li=()=>S.lang==="id"?0:1;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const zp=n=>n.toLocaleString(S.lang==="id"?"id-ID":"en-US")+" ZP";
const shuffle=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const pname=i=>S.prog[i].name.trim()||t().def[i];
const zone=b=>b<LV[S.lv].lo?"low":b>LV[S.lv].hi?"high":"ok";
const zoneTag=b=>`<span class="tag ${zone(b)==="ok"?"ok":"no"}">${t()[zone(b)]}</span>`;
const rank=(h,m)=>h>85?(m>5e6?"A+":"A"):h>=80?"B":h>=70?"C":"D";
const cost=k=>{const c=isCrisis(),b=Min.cost((c?[7e5,3e5,0]:[45e4,15e4,-2e5])[k],k,c);return b>0?Math.round(b*(1+Math.min(.8,.07*week())+(S.term===2?.2:0))/1000)*1000:b};
const total=()=>S.prog.reduce((s,p)=>s+(p.on?p.budget:0),0);
const income=()=>LV[S.lv].inc+TAX[S.tax].m+Min.daily()+(stIdx(avg())>=3?5e4:stIdx(avg())===0?-1e5:0);
const hcol=h=>h>85?"var(--good)":h>=70?"var(--gold)":"var(--bad)";

// ---------- sound, toast, theme ----------
let ac;
function beep(...notes){if(!PR.sound)return;try{ac=ac||new AudioContext();notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),at=ac.currentTime+i*.09;o.frequency.value=f;g.gain.setValueAtTime(.06,at);g.gain.exponentialRampToValueAtTime(.001,at+.14);o.connect(g).connect(ac.destination);o.start(at);o.stop(at+.15)})}catch(e){}}
function toast(m){const x=$("#toast");x.textContent=m;x.hidden=false;clearTimeout(timer);timer=setTimeout(()=>x.hidden=true,2600)}
function applyPrefs(){const r=document.documentElement,th=[origTheme,"light","dark"][PR.theme];if(r.setAttribute){th?r.setAttribute("data-theme",th):r.removeAttribute("data-theme");r.classList.toggle("big",PR.big);r.classList.toggle("lite",!!PR.lite);r.setAttribute("data-style",["normal","pixel","classic"][PR.style||0])}}
const isDark=()=>{const a=document.documentElement.getAttribute?.("data-theme");return a?a==="dark":!!window.matchMedia?.("(prefers-color-scheme: dark)").matches};
function award(i){if(PR.ach.includes(i))return;PR.ach.push(i);toast(`${t().achNew}: ${t().achs[i][0]}`);beep(660,880,1100)}

// ---------- icons ----------
const ic=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const SUN=ic('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1"/>'),MOON=ic('<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10Z"/>'),SND=ic('<path d="M4 9h4l5-4v14l-5-4H4ZM17 8q3 4 0 8"/>'),MUTE=ic('<path d="M4 9h4l5-4v14l-5-4H4ZM17 9l5 6M22 9l-5 6"/>'),GEAR=ic('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>');
const NOTE=ic('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>');
const APPS={app:["#0f8a68"],maker:["#5a55c9"],stats:["#d9602b",'<path d="M16 46V34M28 46V22M40 46V30M52 46V16"/>'],bank:["#b48a12",'<path d="M12 26 32 13l20 13ZM18 30v16M32 30v16M46 30v16M12 51h40"/>'],press:["#2b6cb0",'<path d="M14 16h36v34H14ZM21 25h22M21 33h22M21 41h12"/>'],tax:["#b83b5e",'<path d="M20 46 44 18"/><circle cx="23" cy="23" r="6"/><circle cx="41" cy="41" r="6"/>'],adv:["#178a9c",'<path d="M24 44h16M26 51h12M24 38C12 28 18 12 32 12s20 16 8 26v6H24Z"/>'],ach:["#8a4fbf",'<path d="M22 14h20v12a10 10 0 0 1-20 0ZM22 18h-8q0 12 12 12M42 18h8q0 12-12 12M32 36v12M22 50h20"/>'],set:["#566573",'<path d="M14 22h22M46 22h4M14 42h4M28 42h22"/><circle cx="41" cy="22" r="5"/><circle cx="23" cy="42" r="5"/>']};
const appIco=k=>APPS[k][1]?`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="${APPS[k][0]}"/><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${APPS[k][1]}</g></svg>`:appIcon(k);
const scenePic=(i,label)=>svg(SCENE[i]()+`<g class="cloud" opacity=".8" fill="#fff"><ellipse cx="45" cy="24" rx="20" ry="8"/><ellipse cx="60" cy="19" rx="12" ry="9"/></g>`,label);

// ---------- v4: crises, diplomacy, chat, music, charts ----------
EV.push(
["Hacker menyerang data negara","Hackers attack government data",["Panggil tim siber dan perkuat keamanan","Call the cyber team and harden security"],["Matikan server untuk sementara","Shut the servers down for now"],["Bayar tebusan ke hacker","Pay the hackers' ransom"]],
["Ancaman teroris di ibu kota","Terrorist threat in the capital",["Evakuasi warga dan kerahkan pasukan khusus","Evacuate people and send special forces"],["Perketat penjagaan di jalan","Add guards on the streets"],["Abaikan peringatan","Ignore the warning"]],
["Listrik padam di seluruh negeri","Nationwide blackout",["Perbaiki jaringan dan kirim genset","Repair the grid and send generators"],["Giliran listrik per wilayah","Ration power by region"],["Tunggu sampai menyala sendiri","Wait for it to come back"]],
["Gunung berapi meletus","A volcano erupts",["Evakuasi total dan bangun posko","Full evacuation with shelters"],["Bagikan masker","Hand out masks"],["Suruh warga tetap di rumah","Tell people to just stay home"]]);
SCENE.push(
()=>R(0,0,320,150,"#101a2e")+R(70,18,180,100,"#05080f",8)+R(78,26,164,84,"#10331f")+Array.from({length:6},(_,i)=>P(`M88 ${36+i*13}h${40+(i*47)%100}`,"none","#43e08a",3)).join("")+P("M160 44l34 58h-68Z","#ffcf4a")+P("M160 66v16M160 92v1","none","#222",6)+R(55,118,210,10,"#556",4),
()=>sky("#f3c0a0","#77706a")+house(30,68,60)+house(230,68,60)+R(0,108,320,9,"#f2c14e")+Array.from({length:16},(_,i)=>P(`M${i*22} 117l12-9`,"none","#222",5)).join("")+P("M160 22l38 64h-76Z","#d9362b")+P("M160 45v20M160 76v1","none","#fff",7)+man(105,100,"#24446b")+man(215,100,"#24446b"),
()=>R(0,0,320,150,"#161b33")+R(0,112,320,38,"#242a3d")+[20,75,205,260].map((x,i)=>R(x,45+i%2*18,42,70,"#2e3652")+R(x+8,60+i%2*18,9,9,"#111627")+R(x+25,82,9,9,"#111627")).join("")+P("M168 20l-30 52h20l-8 44 40-62h-22l14-34Z","#ffd23f"),
()=>sky("#c9a9a0","#6d5a4a")+P("M60 116L135 38h50l75 78Z","#5a4038")+P("M135 38q25 14 50 0l-6 30-9-10-8 28-10-30-8 14Z","#ff6b2c")+[[150,24,16],[175,14,20],[205,22,14]].map(a=>C(...a,"#8b8588")).join("")+man(40,104,"#e07a2f","sad"));
const NB=["Aurelia","Nordaria","Salvora"],NBC=["#d9602b","#2b6cb0","#8a4fbf"];
const SCAM=[
{who:["+62 8xx Hadiah","+62 8xx Prizes"],msg:["Selamat! Negara Anda menang 50 miliar ZP. Transfer biaya admin 500.000 ZP sekarang!","Congratulations! Your country won 50 billion ZP. Send a 500,000 ZP fee now!"],yes:["Transfer biaya admin","Send the fee"],loss:5e5,tip:["Hadiah asli tidak pernah minta biaya di depan.","Real prizes never ask for money first."]},
{who:["Admin Bank Negara","State Bank Admin"],msg:["Akun kas negara akan diblokir. Kirim kode OTP Anda sekarang juga.","The treasury account will be locked. Send your OTP code right now."],yes:["Kirim kode OTP","Send the OTP"],loss:9e5,tip:["Jangan pernah membagikan OTP kepada siapa pun.","Never share an OTP with anyone."]},
{who:["Investor Kilat","Quick Investor"],msg:["Titip 700.000 ZP, besok jadi dua kali lipat. Dijamin!","Give me 700,000 ZP and it doubles tomorrow. Guaranteed!"],yes:["Ikut investasi","Invest"],loss:7e5,tip:["Untung pasti dan sangat cepat adalah tanda penipuan.","Guaranteed fast profit is a scam sign."]},
{who:["\"Presiden Aurelia\" (nomor baru)","\"President of Aurelia\" (new number)"],msg:["Ini nomor baruku. Tolong pinjami 600.000 ZP, rahasia ya.","This is my new number. Lend me 600,000 ZP and keep it secret."],yes:["Kirim pinjaman","Send the loan"],loss:6e5,tip:["Cek dulu lewat kontak resmi sebelum mengirim uang.","Check through an official contact before sending money."]}];
const BASE={nb:[...NB],scam:[...SCAM],def:[[...T.id.def],[...T.en.def]]};
// 1942 belum ada HP: semua teks HP diganti jadi meja kerja
let TB=null;
const DESK={id:[[/HP-mu/g,"mejamu"],[/Buka HP/g,"Buka Meja"],[/membuka HP/g,"membuka meja"],[/Tutup HP/g,"Tutup Meja"],[/\bHP\b/g,"meja kerja"],[/Suara Rakyat/g,"Surat Rakyat"],[/Program Maker/g,"Buku Program"]],
en:[[/Open your phone/g,"Go to your desk"],[/your phone/g,"your desk"],[/Use your desk/g,"Use your desk"],[/\b([Oo]pen|[Cc]lose)s? phone/g,"$1 desk"],[/\bphone\b/g,"desk"],[/People's Voice/g,"Public Letters"],[/Program Maker/g,"Program Book"]]};
function swapText(v,l,chat){if(typeof v==="string")return DESK[l].reduce((s,[a,b])=>s.replace(a,b),v).replace(/Zchat/g,chat);if(Array.isArray(v))return v.map(x=>swapText(x,l,chat));if(v&&typeof v==="object")return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,swapText(x,l,chat)]));return v}
function eraText(E){TB=TB||{id:clone(T.id),en:clone(T.en)};["id","en"].forEach((l,i)=>{const base=TB[l];for(const k in base)T[l][k]=E&&S.era==="past"&&!/^(now|tm)/.test(k)?swapText(base[k],l,E.chat[i]):base[k];
if(S.era==="past")Object.assign(T[l],{music:"Radio",musicBtn:"Radio",stats:i?"Chart Board":"Papan Grafik",press:i?"Newspaper":"Koran"})})}
function applyEra(){const E=ERAS[S.era],nb=E?E.nb:BASE.nb,sc=E?E.scam:BASE.scam;eraText(E);NB.splice(0,3,...nb);SCAM.splice(0,SCAM.length,...sc);
["id","en"].forEach((l,i)=>{T[l].def=E?E.def[i]:BASE.def[i];T[l].chat=E?E.chat[i]:"Zchat"});document.documentElement.setAttribute?.("data-era",S.era)}
const X={id:{lv:["Mudah · 5 hari","Normal · 7 hari","Sulit · 14 hari","Sandbox · bebas"],intro:"Pimpin negara, jaga rakyat tetap bahagia, jaga kas, dan jalin hubungan dengan negara tetangga.",result:"Masa jabatan selesai",chat:"Zchat",sbx:"Sandbox",music:"Musik",crisis:"KRISIS SERIUS",status:"Status negara",stn:["Terisolasi","Tegang","Netral","Bersahabat","Sekutu Dunia"],offer:"{c} menawarkan bantuan {m}.",accept:"Terima bantuan",reject:"Tolak",accepted:"Bantuan diterima. Hubungan dengan {c} naik.",rejected:"Bantuan ditolak. Hubungan dengan {c} turun.",gov:"Grup Kabinet",ask:"Minta bantuan",wait:"Kamu bisa minta bantuan lagi pada hari {d}.",got:"{c} mengirim {m}.",no:"{c} menolak. Hubungan kalian belum cukup dekat.",askMsg:"Halo {c}, negara kami butuh bantuan.",block:"Blokir dan laporkan",blocked:"Nomor diblokir. Bagus!",scammed:"Kamu tertipu! Kehilangan {m}.",scamChat:"Nomor tak dikenal",newScam:"Ada pesan baru di Zchat",mFin:["Menteri Keuangan","Kas kita sekarang {m}."],mSos:["Menteri Sosial","Bapak/Ibu Presiden, cek Suara Rakyat untuk kondisi warga."],mSec:["Menteri Pertahanan","Darurat! {e}. Mohon keputusan segera."],mDip:["Menteri Luar Negeri","Status negara kita: {s}."],statusNote:"Status Bersahabat menambah pajak 50.000 ZP per hari. Status di bawah Netral dan terlalu rendah mengurangi 100.000 ZP.",extra:"Transaksi lain",help:"Bantuan",scamL:"Penipuan",add:"Tambah 5 juta ZP",up:"Kebahagiaan +10",down:"Kebahagiaan -10",tCrisis:"Munculkan krisis",tScam:"Kirim penipu",tOffer:"Tawaran bantuan",menu:"Kembali ke menu",chHappy:"Kebahagiaan rakyat",chMoney:"Kas negara (juta ZP)",chFlow:"Masuk dan keluar per hari",chSpend:"Anggaran program",chRel:"Hubungan negara",tapPt:"Ketuk titik untuk melihat nilai.",inL:"Masuk",outL:"Keluar"},
en:{lv:["Easy · 5 days","Normal · 7 days","Hard · 14 days","Sandbox · free"],intro:"Lead your country, keep people happy, protect the budget, and get along with your neighbors.",result:"Your term is over",chat:"Zchat",sbx:"Sandbox",music:"Music",crisis:"SERIOUS CRISIS",status:"Country status",stn:["Isolated","Tense","Neutral","Friendly","World Ally"],offer:"{c} offers {m} in aid.",accept:"Accept aid",reject:"Decline",accepted:"Aid accepted. Relations with {c} went up.",rejected:"Aid declined. Relations with {c} went down.",gov:"Cabinet Group",ask:"Ask for help",wait:"You can ask for help again on day {d}.",got:"{c} sent {m}.",no:"{c} said no. You are not close enough yet.",askMsg:"Hello {c}, our country needs help.",block:"Block and report",blocked:"Number blocked. Well done!",scammed:"You were scammed! You lost {m}.",scamChat:"Unknown numbers",newScam:"New message in Zchat",mFin:["Finance Minister","Our budget is now {m}."],mSos:["Social Minister","President, check People's Voice to see how citizens feel."],mSec:["Defense Minister","Emergency! {e}. We need your decision now."],mDip:["Foreign Minister","Our country status: {s}."],statusNote:"Friendly status adds 50,000 ZP in daily tax. A very low status removes 100,000 ZP.",extra:"Other transactions",help:"Aid",scamL:"Scam",add:"Add 5 million ZP",up:"Happiness +10",down:"Happiness -10",tCrisis:"Trigger a crisis",tScam:"Send a scammer",tOffer:"Offer aid",menu:"Back to menu",chHappy:"Public happiness",chMoney:"National budget (million ZP)",chFlow:"Daily money in and out",chSpend:"Program budgets",chRel:"Relations",tapPt:"Tap a point to see its value.",inL:"In",outL:"Out"}};
for(const k in X)Object.assign(T[k],X[k]);
T.id.rl[5]="Kebahagiaan menentukan rank. Uang menentukan bonus A+.";T.id.helps[0]="Selesaikan satu masalah setiap hari sampai masa jabatan selesai.";T.en.helps[0]="Solve one problem a day until your term ends.";
APPS.chat=["#16a34a",'<path d="M12 16h40v28H30L18 53v-9h-6ZM24 26h16l-16 9h16"/>'];APPS.sbx=["#c2410c",'<path d="M14 50h36M20 50l5-24h14l5 24M26 26v-8h12v8"/>'];
const avg=()=>Math.round(S.rel.reduce((a,b)=>a+b)/3),stIdx=v=>v<30?0:v<45?1:v<65?2:v<80?3:4;
const sandbox=()=>S.lv===3,ndays=()=>S.lv===5?S.cdays:LV[S.lv].days;
const CRISIS=new Set([10,11,12,13]),CORRUPT=new Set([7]),POOL={now:[[0,1,2,3,4,5,6,7,8,9],[10,11,12,13]]};
for(const [key,E] of Object.entries(ERAS)){POOL[key]=[[],[]];E.ev.forEach(e=>{const i=EV.length,[a,b,c,d,f,pic,crisis,corrupt]=e;EV.push([a,b,c,d,f]);SCENE[i]=()=>eraScene(pic);POOL[key][crisis?1:0].push(i);if(crisis)CRISIS.add(i);if(corrupt)CORRUPT.add(i)})}
Chain.init();
const isCrisis=()=>CRISIS.has(S.deck[S.day-1]);
const rnd=n=>Math.floor(Math.random()*n);
const money=(label,amt)=>{S.money+=amt;S.extra.push({day:S.day,label,amt});S.mh[S.mh.length-1]=S.money};
function buildDeck(){const a=shuffle(POOL[S.era][0]),c=shuffle(POOL[S.era][1]),every=S.lv===5?(S.ccrisis?Math.min(3,S.cdays):0):S.term===2?({0:4,1:2,2:2}[S.lv]||3):{1:3,2:3,3:4,4:3}[S.lv],n=inf()?21:ndays();let i=0,j=0;
return Array.from({length:n},(_,d)=>every&&(d+1)%every===0?c[j++%c.length]:a[i++%a.length])}
function makeOffer(){S.offer={c:rnd(3),amt:(3e5+rnd(3)*1e5)*(Min.has(3)?1.5:1)}}
function makeScam(){S.scams.push({i:(S.scams.length+S.seed)%SCAM.length,day:S.day,act:null})}
function newDay(){S.choice=null;if(S.lv===4&&S.day>=50)unlockTM();S.order=shuffle([0,1,2]);S.offer=null;
if(inf()&&S.day>S.deck.length)S.deck.push(...buildDeck());
Chain.today();
if(isCrisis()||S.day%7===4)makeOffer();
if(S.day%3===2){makeScam();toast(t().newScam)}
if(endless()&&S.day>1&&(S.day-1)%7===0)toast(t().week.replace("{w}",week()+1).replace("{p}",Math.min(80,week()*7)));
if(isCrisis())beep(220,220,220)}
function answerOffer(yes){const o=S.offer;if(!o)return;const L=t(),c=NB[o.c];S.offer=null;
if(yes){money(`${L.help}: ${c}`,o.amt);S.rel[o.c]=Math.min(100,S.rel[o.c]+12);toast(L.accepted.replace("{c}",c));beep(523,784)}
else{S.rel[o.c]=Math.max(0,S.rel[o.c]-12);toast(L.rejected.replace("{c}",c));beep(300,220)}}
function askHelp(i){if(S.day<S.askDay)return;const L=t(),c=NB[i],r=S.rel[i];S.askDay=S.day+3;
if(r<40){S.asked[i]=L.no.replace("{c}",c);return beep(220)}
const amt=r>=60?7e5:4e5;money(`${L.help}: ${c}`,amt);S.rel[i]=Math.min(100,r+5);S.asked[i]=L.got.replace("{c}",c).replace("{m}",zp(amt));beep(523,784)}
function answerScam(n,yes){const s=S.scams[n];if(!s||s.act)return;const c=SCAM[s.i%SCAM.length];s.act=yes?"paid":"blocked";
if(yes&&Min.has(5)){s.act="blocked";toast(li()?"Your Cyber Minister stopped the transfer.":"Menteri Siber menahan transfermu.")}else if(yes){money(`${t().scamL}: ${c.who[li()]}`,-c.loss);S.happy=Math.max(0,S.happy-3);beep(200,150)}else{S.happy=Math.min(100,S.happy+1);beep(660,880)}}
const pending=()=>S.scams.filter(s=>!s.act).length+(S.offer?1:0);
const offerCard=()=>{const L=t(),o=S.offer;return o?`<div class="card offer"><div class="head">${avatar(o.c)}<strong>${L.offer.replace("{c}",NB[o.c]).replace("{m}",zp(o.amt))}</strong></div><div class="row left"><button class="primary" data-a="offer" data-v="1">${L.accept}</button><button data-a="offer" data-v="0">${L.reject}</button></div></div>`:""};
const avatar=(i,txt,col)=>`<span class="av" style="background:${col||NBC[i]}">${txt||NB[i][0]}</span>`;
const bubble=(who,text,me)=>`<div class="bub ${me?"me":""}">${who?`<b>${esc(who)}</b>`:""}${esc(text)}</div>`;
const statusCard=()=>{const L=t(),v=avg();return `<div class="card"><div class="row"><strong>${L.status}</strong><span class="tag ${v>=45?"ok":"no"}">${L.stn[stIdx(v)]} · ${v}</span></div>${S.rel.map((r,i)=>`<div class="row"><span>${NB[i]}</span><span class="mute">${L.stn[stIdx(r)]} · ${r}</span></div><div class="bar"><b style="width:${r}%;background:${NBC[i]}"></b></div>`).join("")}</div>`};
function chatPage(L){
if(!room){const row=(id,av,name,sub,badge)=>`<button class="chatrow" data-a="room" data-v="${id}">${av}<span><strong>${name}</strong><br><small>${sub}</small></span>${badge?`<em>${badge}</em>`:""}</button>`;
return statusCard()+row("gov",avatar(0,"★","#0f7358"),L.gov,L.mFin[0],isCrisis()?"!":"")+NB.map((n,i)=>row(i,avatar(i),n,L.stn[stIdx(S.rel[i])],S.offer?.c===i?"1":"")).join("")+row("scam",avatar(0,"?","#6b7280"),L.scamChat,S.scams.length?SCAM[S.scams.at(-1).i%SCAM.length].who[li()]:L.empty,S.scams.filter(s=>!s.act).length||"")+`<p class="mute">${L.statusNote}</p>`}
if(room==="gov"){const say=(m,o={})=>bubble(m[0],m[1].replace("{m}",o.m).replace("{e}",o.e).replace("{s}",o.s));
return `<h3>${L.gov}</h3>`+(isCrisis()?say(L.mSec,{e:EV[S.deck[S.day-1]][li()]}):"")+say(L.mFin,{m:zp(S.money)})+say(L.mDip,{s:L.stn[stIdx(avg())]})+say(L.mSos)+tips().map(x=>bubble(L.adv,x)).join("")}
if(room==="scam")return `<h3>${L.scamChat}</h3>`+(S.scams.length?S.scams.map((s,n)=>{const c=SCAM[s.i%SCAM.length],k=li();return bubble(c.who[k],c.msg[k])+(s.act?bubble("",(s.act==="paid"?L.scammed.replace("{m}",zp(c.loss)):L.blocked)+" "+c.tip[k],true):`<div class="row left"><button data-a="pay" data-v="${n}">${c.yes[k]}</button><button data-a="block" data-v="${n}">${L.block}</button></div>`)}).reverse().join(""):`<p class="mute">${L.empty}</p>`);
const i=+room;return `<div class="head">${avatar(i)}<div><h3>${NB[i]}</h3><span class="mute">${L.stn[stIdx(S.rel[i])]} · ${S.rel[i]}</span></div></div>`+(S.asked[i]?bubble("",L.askMsg.replace("{c}",NB[i]),true)+bubble(NB[i],S.asked[i]):"")+(S.offer?.c===i?offerCard():"")+(S.day<S.askDay?`<p class="mute">${L.wait.replace("{d}",S.askDay)}</p>`:`<button class="primary" data-a="ask" data-v="${i}">${L.ask}</button>`)}

// ---------- charts ----------
let gid=0;
function chart(vals,max,target,label,fmt,color="var(--accent)",start=0){const W=320,H=170,n=inf()?Math.max(7,vals.length-1):Math.max(ndays(),1),id="g"+(gid++),
x=i=>34+i*(W-50)/n,y=v=>H-24-Math.max(0,Math.min(v,max))/max*(H-48),pts=vals.map((v,i)=>[x(i),y(v)]);
const line=pts.map((p,i)=>{if(!i)return`M${p}`;const q=pts[i-1],m=(q[0]+p[0])/2;return`C${m},${q[1]} ${m},${p[1]} ${p}`}).join("");
const last=vals.at(-1),diff=vals.length>1?last-vals.at(-2):0,step=Math.ceil(n/10);
return `<div class="row"><h3>${label}</h3><span><b class="kpi" style="color:${color}">${fmt(last)}</b> <span class="tag ${diff>=0?"ok":"no"}">${diff>=0?"▲":"▼"} ${fmt(Math.abs(diff))}</span></span></div>
<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}: ${vals.map(fmt).join(", ")}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".45"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
${[0,.25,.5,.75,1].map(f=>`<line x1="34" x2="${W-16}" y1="${y(max*f)}" y2="${y(max*f)}" stroke="var(--line)" stroke-dasharray="2 4"/><text x="28" y="${y(max*f)+3}" text-anchor="end" font-size="9" fill="var(--mute)">${fmt(max*f)}</text>`).join("")}
<line x1="34" x2="${W-16}" y1="${y(target)}" y2="${y(target)}" stroke="var(--gold)" stroke-dasharray="6 4" stroke-width="1.5"/><text x="${W-16}" y="${y(target)-4}" text-anchor="end" font-size="9" font-weight="700" fill="var(--gold)">${t().target} ${fmt(target)}</text>
<path d="${line}L${x(vals.length-1)},${y(0)}L${x(0)},${y(0)}Z" fill="url(#${id})"/><path class="draw" pathLength="1" d="${line}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
${vals.map((v,i)=>`<g data-a="pt" data-v="${t().day} ${i+start}: ${fmt(v)}" style="cursor:pointer"><circle cx="${x(i)}" cy="${y(v)}" r="11" fill="transparent"/><circle cx="${x(i)}" cy="${y(v)}" r="${i===vals.length-1?5:3.5}" fill="var(--card)" stroke="${color}" stroke-width="2.5"/></g>`).join("")}
${Array.from({length:n+1},(_,d)=>d%step?"":`<text x="${x(d)}" y="${H-7}" text-anchor="middle" font-size="9" fill="var(--mute)">${d+start}</text>`).join("")}</svg>`}
function flowChart(){const L=t(),rows=S.log.slice(-14),max=Math.max(...rows.flatMap(r=>[r.inc,r.spend+Math.max(0,r.cost)]),1),w=280/rows.length;
return `<h3>${L.chFlow}</h3><svg class="chart" viewBox="0 0 320 130" role="img" aria-label="${L.chFlow}">${rows.map((r,i)=>[[r.inc,"var(--good)",L.inL],[r.spend+Math.max(0,r.cost),"var(--bad)",L.outL]].map(([v,c,n],j)=>`<rect data-a="pt" data-v="${n}: ${zp(v)}" x="${20+i*w+j*w*.38+w*.08}" y="${108-v/max*100}" width="${w*.34}" height="${v/max*100}" rx="3" fill="${c}"/>`).join("")+`<text x="${20+i*w+w/2}" y="123" text-anchor="middle" font-size="9" fill="var(--mute)">${S.log.length-rows.length+i+1}</text>`).join("")}</svg><div class="row left"><span class="tag ok">■ ${L.inL}</span><span class="tag no">■ ${L.outL}</span></div>`}
function donut(){const L=t(),sum=total();if(!sum)return"";let off=25;
return `<div class="card"><h3>${L.chSpend}</h3><div class="row" style="flex-wrap:nowrap"><svg viewBox="0 0 42 42" style="width:130px;flex:none">${S.prog.map((p,i)=>{if(!p.on||!p.budget)return"";const pc=p.budget/sum*100,c=`<circle cx="21" cy="21" r="15.9155" fill="none" stroke="${CAT[i]}" stroke-width="7" stroke-dasharray="${pc} ${100-pc}" stroke-dashoffset="${off}"/>`;off-=pc;return c}).join("")}</svg><div>${S.prog.map((p,i)=>p.on?`<div class="mute"><span style="color:${CAT[i]}">●</span> ${esc(pname(i))}: ${Math.round(p.budget/sum*100)}%</div>`:"").join("")}</div></div></div>`}
function gauge(v){const c=v>85?"var(--good)":v>=70?"var(--gold)":"var(--bad)",a=Math.PI*(1-v/100),x=100+78*Math.cos(a),y=100-78*Math.sin(a);
return `<svg class="chart" viewBox="0 0 200 118" role="img" aria-label="${t().chHappy} ${v}%"><path d="M22 100A78 78 0 0 1 178 100" fill="none" stroke="var(--line)" stroke-width="16" stroke-linecap="round"/>${v?`<path d="M22 100A78 78 0 0 1 ${x} ${y}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`:""}<text x="100" y="94" text-anchor="middle" font-size="34" font-weight="800" fill="var(--fg)">${v}%</text><text x="100" y="114" text-anchor="middle" font-size="10" fill="var(--mute)">${t().chHappy}</text></svg>`}
function radar(){const L=t(),n=S.prog.filter(p=>p.on&&zone(p.budget)==="ok").length,v=[S.happy,Math.min(100,Math.max(0,S.money/8e4)),avg(),n/3*100,S.log.length?S.log.filter(r=>r.k===0).length/S.log.length*100:0];
const pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/5;return [150+Math.cos(a)*r*.78,100+Math.sin(a)*r*.78]};const poly=f=>v.map((x,i)=>pt(i,f(x))).join(" ");
return `<h3>${L.radar}</h3><svg class="chart" viewBox="0 0 300 195" role="img" aria-label="${L.radar}: ${v.map((x,i)=>L.axes[i]+" "+Math.round(x)).join(", ")}">${[25,50,75,100].map(r=>`<polygon points="${poly(()=>r)}" fill="none" stroke="var(--line)"/>`).join("")}${v.map((x,i)=>`<line x1="150" y1="100" x2="${pt(i,100)[0]}" y2="${pt(i,100)[1]}" stroke="var(--line)"/>`).join("")}<polygon points="${poly(x=>x)}" fill="var(--accent)" fill-opacity=".3" stroke="var(--accent)" stroke-width="2.5"/>${v.map((x,i)=>{const p=pt(i,x),q=pt(i,120);return `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="var(--accent)"/><text x="${q[0]}" y="${q[1]+3}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--fg)">${L.axes[i]} ${Math.round(x)}</text>`}).join("")}</svg>`}
function statsPage(L){const from=inf()?Math.max(0,S.hist.length-15):0,m=S.mh.slice(from).map(v=>v/1e6);
return `<div class="card">${gauge(S.happy)}</div><div class="card">${radar()}</div><p class="mute" id="pt" aria-live="polite">${L.tapPt}</p><div class="card">${chart(S.hist.slice(from),100,85,L.chHappy,v=>Math.round(v),"var(--accent)",from)}</div><div class="card">${chart(m,Math.max(8,Math.ceil(Math.max(...m)/4)*4),5,L.chMoney,v=>+v.toFixed(1),"var(--gold)",from)}</div>${S.log.length?`<div class="card">${flowChart()}</div>`:""}${donut()}${statusCard()}`}

// ---------- v5: endless, music app, dock, tutorial, quality of life ----------
const Y={id:{lv:["Mudah","Normal","Sulit","Sandbox","Endless"],lvd:["5 hari. Santai, tanpa krisis.","7 hari. Ada krisis serius.","14 hari. Uang ketat, krisis sering.","Bebas. Tidak bisa kalah.","Sulit tanpa akhir. Bertahan selama mungkin."],music:"Music",musicBtn:"Musik",tracks:["Taman Tenang","Pagi Cerah","Malam Bintang","Hujan Lembut"],play:"Putar",pause:"Jeda",vol:"Volume",give:"Menyerah",quit:"Kamu menyerah dan mundur sebagai presiden.",broke:"Anggaran habis. Negara bangkrut!",riot:"Kebahagiaan habis. Rakyat memaksa kamu turun!",survived:"Hari bertahan",bestDays:"Rekor Endless: {d} hari",safe:"Pakai anggaran aman",copy:"Salin hasil",copied:"Hasil disalin",copyFail:"Tidak bisa menyalin di sini",quick:"Lewati laporan harian",summary:"Hari {d} selesai. Kas {m}.",low:"Terlalu rendah, bahaya!",warnM:"Kas hampir habis!",warnH:"Rakyat mulai demo. Segera bantu mereka!",goodC:"Keputusan terbaik",blockC:"Penipu diblokir",level:"Pilih mode",tutNext:"Lanjut",tutDone:"Mulai memimpin",tut:[["Ambil keputusan","Setiap hari ada satu masalah. Pilih satu keputusan lalu akhiri hari."],["Pakai HP-mu","Lewat tombol di bawah kamu bisa membuka Suara Rakyat, Program Maker, Zchat, dan Grafik."],["Jangan sampai habis","Game over jika anggaran atau kebahagiaan habis. Waspadai penipu di Zchat."]],notif:"Notifikasi",nOffer:"Ada tawaran bantuan",nScam:"Ada pesan dari nomor tak dikenal",week:"Minggu {w}: biaya keputusan naik {p}%"},
en:{lv:["Easy","Normal","Hard","Sandbox","Endless"],lvd:["5 days. Relaxed, no crises.","7 days. Serious crises happen.","14 days. Tight money, frequent crises.","Free play. You cannot lose.","Hard with no end. Survive as long as you can."],music:"Music",musicBtn:"Music",tracks:["Quiet Garden","Bright Morning","Starry Night","Soft Rain"],play:"Play",pause:"Pause",vol:"Volume",give:"Surrender",quit:"You surrendered and stepped down.",broke:"The budget ran out. The country is bankrupt!",riot:"Happiness ran out. The people forced you out!",survived:"Days survived",bestDays:"Endless record: {d} days",safe:"Use safe budgets",copy:"Copy result",copied:"Result copied",copyFail:"Copying is not available here",quick:"Skip daily report",summary:"Day {d} done. Budget {m}.",warnM:"The budget is almost gone!",warnH:"Protests are starting. Help your people now!",goodC:"Best decisions",blockC:"Scammers blocked",level:"Choose a mode",tutNext:"Next",tutDone:"Start leading",tut:[["Make decisions","Each day brings one problem. Pick a decision, then end the day."],["Use your phone","The bottom buttons open People's Voice, Program Maker, Zchat and Charts."],["Don't run out","It is game over if money or happiness runs out. Watch for scammers in Zchat."]],notif:"Notifications",nOffer:"You have an aid offer",nScam:"Message from an unknown number",week:"Week {w}: decisions cost {p}% more"}};
for(const k in Y)Object.assign(T[k],Y[k]);
T.id.rl[6]="Game over jika anggaran habis atau kebahagiaan habis (0%), kecuali di Sandbox.";T.en.rl[6]="Game over if the budget or happiness (0%) runs out, except in Sandbox.";
const M={id:{custom:["Custom","Pilih sendiri jumlah hari dan krisis."],days:"Jumlah hari",crisisQ:"Krisis serius",yes:"Ada",no:"Tidak ada",mm:"Menu utama",pickMode:"Pilih gamemode",normalT:"Normal",normalD:"Jadi presiden: ambil keputusan, buat program, dan jaga kas.",riotD:"Tower defense: tenangkan massa sebelum sampai ke istana."},
en:{custom:["Custom","Choose your own days and crises."],days:"Number of days",crisisQ:"Serious crises",yes:"On",no:"Off",mm:"Main menu",pickMode:"Choose a game mode",normalT:"Normal",normalD:"Be president: make decisions, build programs and protect the budget.",riotD:"Tower defense: calm the crowd before it reaches the palace."}};
for(const k in M){Object.assign(T[k],M[k]);T[k].lv.push(M[k].custom[0]);T[k].lvd.push(M[k].custom[1])}
const lobby=()=>["menu","start","riot","time","online","log"].includes(S.view);
const unlockTM=()=>{if(PR.tm)return;PR.tm=true;store("ps-pref",PR);setTimeout(()=>{toast(t().tmNew);beep(523,784,1046,1318)},600)};
const eraName=k=>k==="now"?t().nowName:ERAS[k].name[li()];
function eraThumb(k){const o=S.era;S.era=k;const h=svg(palace(),"");S.era=o;return h}
const timeView=()=>{const L=t();return `<div class="col narrow"><h1>Time Machine</h1><p>${PR.tm?L.tmPick:L.tmLock}</p>${PR.tm?"":`<div class="card">${L.tmReq.map(x=>`<p>🔒 ${x}</p>`).join("")}<p class="mute">${L.tmProg.replace("{d}",Math.min(50,PR.bestDays))}</p></div>`}
<div class="eras">${["past","now","future"].map(k=>{const open=PR.tm||k==="now";return `<button data-a="era" data-v="${k}" aria-pressed="${S.era===k}" class="${open?"":"locked-card"}" ${open?"":"disabled"}>${eraThumb(k)}<span><strong>${open?"":"🔒 "}${eraName(k)}</strong><small>${k==="now"?L.nowDesc:ERAS[k].desc[li()]}</small></span></button>`}).join("")}</div></div>`};
const LOG=[["3.0",["Kejadian berantai: keputusan punya akibat","Pilih menteri dengan bonus dan kelemahan","Pemilu dan periode kedua","Coop: pilih hari dan zaman, plus program bersama","Papan peringkat teman","Avatar presiden dan bendera"],["Chain events: decisions have consequences","Pick ministers with a bonus and a weakness","Elections and a second term","Co-op: choose days and era, plus shared programs","Friend leaderboard","President avatar and flag"]],
["2.2",["Gaya tampilan baru: Pixel dan Klasik","Pengaturan Kurangi animasi agar tidak lag","1942 memakai meja kerja, bukan HP"],["New UI styles: Pixel and Classic","Reduce animation setting to cut lag","1942 uses a desk instead of a phone"]],
["2.1",["Animasi wormhole saat memakai Time Machine","Animasi ganti hari, krisis, uang, dan tombol","Latar bergerak sesuai zaman","Topbar sama di semua halaman","Setiap halaman punya alamat sendiri"],["Wormhole animation for the Time Machine","New day, crisis, money and button animations","Moving background for each era","Same top bar on every page","Every page has its own address"]],
["2.0",["Teman, cari user, dan chat","Coop presiden dengan teman atau pemain acak","Lapor dan blokir pemain","Update log dan grafik baru"],["Friends, user search and chat","President co-op with friends or random players","Report and block players","Update log and new graphics"]],
["1.6",["Time Machine: 1942 dan 3072","Sprite baru, Kalender, Catatan","Perbaikan bug Lanjutkan permainan"],["Time Machine: 1942 and 3072","New sprites, Calendar, Notes","Continue-game bug fixed"]],
["1.5",["Riot Control (tower defense)","Mode Custom"],["Riot Control (tower defense)","Custom mode"]],
["1.4",["Mode Endless, aplikasi Music, tutorial"],["Endless mode, Music app, tutorial"]],
["1.3",["Sandbox, krisis serius, Zchat, negara tetangga"],["Sandbox, serious crises, Zchat, neighbor countries"]],
["1.2",["9 aplikasi HP, grafik, mode gelap, simpan otomatis"],["9 phone apps, charts, dark mode, autosave"]],
["1.1",["Program Maker, pilihan bahasa, gambar"],["Program Maker, language picker, pictures"]],
["1.0",["Rilis pertama"],["First release"]]];
const logView=()=>`<div class="col narrow"><h1>Update log</h1>${LOG.map(([v,id,en])=>`<div class="card log"><h3>v${v}</h3><ul>${(li()?en:id).map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`;
const menuView=()=>{const L=t();return `<div class="col narrow"><h1 class="hero">${L.title}</h1><p>${L.pickMode} · <strong>${eraName(S.era)}</strong></p><div class="menu">
<button data-a="president">${svg(palace(),"")}<span><strong>${L.normalT}</strong><small>${L.normalD}</small></span></button>
<button data-a="riot">${svg(SCENE[11]().replace(/.*/s,m=>sky("#f3d2b0","#8d9096")+man(40,96,"#2b6cb0","happy")+man(80,96,"#3d4a5c","happy")+[170,215,260].map((x,i)=>man(x,96,["#e07a2f","#7b4b94","#d9466f"][i],"sad")+P(`M${x+14} 108V56`,"none","#6b4a32",4)+R(x-2,40,32,20,"#fff",3)).join("")),"")}<span><strong>Riot Control</strong><small>${L.riotD}</small></span></button>
<button data-a="time">${svg(R(0,0,320,150,"#1c1440")+[62,48,34,20].map((r,i)=>`<circle cx="160" cy="75" r="${r}" fill="none" stroke="${["#38e8ff","#ff58c8","#ffe36b","#fff"][i]}" stroke-width="5" stroke-dasharray="${30-i*4} 10"/>`).join("")+P("M160 75V50M160 75l18 10","none","#fff",5)+TXTS(48,82,"1942","#d7b274",24)+TXTS(272,82,"3072","#8ee9ff",24),"")}<span><strong>${PR.tm?"":"🔒 "}Time Machine</strong><small>${L.tmD}</small></span></button>
<button data-a="online">${svg(sky()+man(110,96,"#2b6cb0","happy")+man(210,96,"#c2456b","happy")+R(132,58,56,26,"#fff",9)+P("M145 84l-6 12 18-12Z","#fff")+TXTS(160,76,"GG!","#16a34a",17),"")}<span><strong>👥 ${Online.text().title}</strong><small>${Online.text().card}</small></span></button></div>
<button data-a="log">📜 Update log · v${LOG[0][0]}</button></div>`};
const TM={id:{nowName:"Masa Kini",nowDesc:"Dunia modern dengan HP dan internet.",tmD:"Pergi ke 1942 atau 3072.",tmPick:"Pilih zaman. Berlaku untuk Normal dan Riot Control.",tmLock:"Masih terkunci. Selesaikan salah satu tantangan ini:",tmReq:["Raih minimal A di mode Sulit","Raih minimal A di Riot Control Realistic","Bertahan sampai hari ke-50 di Endless"],tmProg:"Rekor Endless kamu: {d}/50 hari",tmNew:"Time Machine terbuka!",cal:"Kalender",note:"Catatan",noCrisis:"Tidak ada krisis terjadwal",crisisNow:"Krisis terjadi hari ini",crisisIn:"Krisis berikutnya {n} hari lagi",calHint:"Kotak merah adalah hari krisis.",noteL:"Catatan presiden",noteP:"Tulis strategimu di sini",noteS:"Tersimpan otomatis di perangkat ini.",radar:"Rapor negara",axes:["Senang","Kas","Status","Program","Keputusan"]},
en:{nowName:"The Present",nowDesc:"The modern world with phones and internet.",tmD:"Travel to 1942 or 3072.",tmPick:"Pick a time. It applies to Normal and Riot Control.",tmLock:"Still locked. Complete one of these:",tmReq:["Get at least an A on Hard","Get at least an A in Riot Control Realistic","Survive to day 50 in Endless"],tmProg:"Your Endless record: {d}/50 days",tmNew:"Time Machine unlocked!",cal:"Calendar",note:"Notes",noCrisis:"No crisis scheduled",crisisNow:"A crisis is happening today",crisisIn:"Next crisis in {n} days",calHint:"Red boxes are crisis days.",noteL:"President's notes",noteP:"Write your strategy here",noteS:"Saved automatically on this device.",radar:"Country report",axes:["Mood","Money","Status","Programs","Choices"]}};
for(const k in TM)Object.assign(T[k],TM[k]);
const endless=()=>S.lv===4,inf=()=>S.lv===3||S.lv===4,week=()=>endless()?Math.floor((S.day-1)/7):0;
const dead=()=>sandbox()?null:S.money<=0?"broke":S.happy<=0?"riot":null;
function checkDead(){const o=S.view==="day"&&dead();if(o){S.report={over:o};phone=null;finish()}}
APPS.cal=["#e0533d",'<path d="M14 18h36v34H14ZM14 29h36M23 12v10M41 12v10M23 38h4M37 38h4"/>'];APPS.note=["#c99a1a",'<path d="M17 12h30v40H17ZM24 23h16M24 32h16M24 41h9"/>'];
APPS.music=["#db2777",'<path d="M26 44V18l22-4v26"/><circle cx="20" cy="45" r="6"/><circle cx="42" cy="41" r="6"/>'];
const TRACKS=[
{every:6,wave:"triangle",pad:.022,pluck:.014,ch:[[130.81,164.81,196,246.94],[110,130.81,164.81,196],[87.31,130.81,174.61,220],[98,146.83,196,246.94]],notes:[523.25,587.33,659.25,783.99,880],at:[1,2.5,4]},
{every:4,wave:"sine",pad:.03,pluck:.02,ch:[[146.83,185,220,277.18],[123.47,146.83,185,220],[98,123.47,146.83,185],[110,138.59,164.81,220]],notes:[587.33,659.25,739.99,880,987.77],at:[.3,1.1,1.9,2.7]},
{every:8,wave:"sine",pad:.035,pluck:.01,ch:[[110,130.81,164.81,246.94],[87.31,110,130.81,164.81],[73.42,110,146.83,174.61],[82.41,123.47,164.81,196]],notes:[880,987.77,1046.5,1318.5],at:[2,5]},
{every:7,wave:"sine",pad:.018,pluck:.009,rain:.05,ch:[[130.81,196,246.94],[110,164.81,261.63],[87.31,174.61,220]],notes:[523.25,659.25,783.99],at:[3]}];
let bgm=null,bar=0;
function stopMusic(){if(!bgm)return;clearInterval(bgm.timer);const b=bgm;bgm=null;b.out.gain.setTargetAtTime(0,ac.currentTime,.2);setTimeout(()=>{b.noise?.stop();b.out.disconnect()},900)}
function music(){if(!PR.music||document.hidden)return stopMusic();
if(bgm&&bgm.track===PR.track)return;stopMusic();try{ac=ac||new AudioContext();ac.resume?.();const K=TRACKS[PR.track],out=ac.createGain(),lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=1400;out.gain.value=PR.vol/60;lp.connect(out).connect(ac.destination);
const tone=(f,at,len,vol,type="sine")=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(vol,at+Math.min(1.6,len/3));g.gain.linearRampToValueAtTime(0,at+len);o.connect(g).connect(lp);o.start(at);o.stop(at+len)};
let noise=null;if(K.rain){const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;noise=ac.createBufferSource();noise.buffer=buf;noise.loop=true;const g=ac.createGain();g.gain.value=K.rain;noise.connect(g).connect(lp);noise.start()}
const play=()=>{const at=ac.currentTime+.05;K.ch[bar++%K.ch.length].forEach(f=>tone(f,at,K.every+1,K.pad,K.wave));K.at.forEach(d=>tone(K.notes[rnd(K.notes.length)],at+d+Math.random()*.3,2.2,K.pluck))};
play();bgm={out,noise,track:PR.track,timer:setInterval(play,K.every*1000)}}catch(e){}}
document.addEventListener("visibilitychange",music);
function musicPage(L){return `<div class="card player"><div class="disc ${PR.music?"spin":""}">${appIco("music")}</div><h3>${L.tracks[PR.track]}</h3><div class="eq ${PR.music?"":"still"}">${"<i></i>".repeat(14)}</div>
<div class="row" style="justify-content:center"><button data-a="track" data-v="${(PR.track+3)%4}" aria-label="previous">◀◀</button><button class="primary" data-a="music">${PR.music?L.pause:L.play}</button><button data-a="track" data-v="${(PR.track+1)%4}" aria-label="next">▶▶</button></div>
<label>${L.vol}<input type="range" data-vol min="0" max="100" value="${PR.vol}"></label></div>${L.tracks.map((n,i)=>`<button class="chatrow" data-a="track" data-v="${i}" aria-pressed="${PR.track===i}"><span></span><span>${n}</span></button>`).join("")}`}
const modeCards=()=>`<div class="modes">${t().lv.map((n,i)=>`<button data-a="lv" data-v="${i}" aria-pressed="${S.lv===i}"><strong>${n}</strong><small>${t().lvd[i]}</small></button>`).join("")}</div>`;
function dock(){const L=t(),f=$("#fab"),sc=S.scams.filter(s=>!s.act).length;f.hidden=lobby();
f.innerHTML=[["app",S.era==="past"?(S.lang==="id"?"Surat":"Letters"):S.lang==="id"?"Suara":"Voice",S.unread],["maker","Program",0],["home",L.phone,0],["chat",L.chat,sc+(S.offer?1:0)],["stats",L.stats,0]].map(([k,n,b])=>`<button data-a="open" data-v="${k}" class="${k==="home"?"mid":""}">${k==="home"?(S.era==="past"?deskIcon:phoneIcon):appIco(k)}<span>${n}</span>${b?`<b>${b}</b>`:""}</button>`).join("")}
let shown=null;
function countUp(){const el=$("#money"),to=S.money;if(lobby()){shown=null;return}if(!el)return;if(!window.requestAnimationFrame){shown=to;return}const from=shown??to;shown=to;if(from===to)return;FX.money(el,to-from,zp(Math.abs(to-from)));const t0=performance.now();
const step=n=>{const k=Math.min(1,(n-t0)/600);el.textContent=zp(Math.round(from+(to-from)*k));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
const confetti=()=>`<div class="confetti" aria-hidden="true">${Array.from({length:40},(_,i)=>`<i style="left:${(i*37)%100}%;background:${["#f2c14e","#d9602b","#2b6cb0","#16a34a","#db2777"][i%5]};animation-delay:${(i%10)*.12}s"></i>`).join("")}</div>`;
const summary=()=>{const L=t();return `<div class="stats"><div class="stat"><span class="mute">${L.survived}</span><b>${S.log.length}</b></div><div class="stat"><span class="mute">${L.goodC}</span><b>${S.log.filter(r=>r.k===0).length}</b></div><div class="stat"><span class="mute">${L.blockC}</span><b>${S.scams.filter(s=>s.act==="blocked").length}</b></div><div class="stat"><span class="mute">${L.status}</span><b>${L.stn[stIdx(avg())]}</b></div></div>`};
function drawTut(){const x=$("#lang"),L=t(),n=S.tut;x.hidden=false;x.innerHTML=`<div class="card" role="dialog" aria-label="${L.tut[n][0]}">${svg(n===0?SCENE[2]():n===1?palace().replace(/man\(.*?\)/g,""):SCENE[10]())}<h2>${L.tut[n][0]}</h2><p>${L.tut[n][1]}</p><div class="days">${[0,1,2].map(i=>`<span class="${i<=n?"on":""}"></span>`).join("")}</div><button class="primary" data-a="tut">${n<2?L.tutNext:L.tutDone}</button></div>`}
const notes=()=>{const L=t(),a=[];if(S.offer)a.push(["chat",L.nOffer]);if(S.scams.some(s=>!s.act))a.push(["chat",L.nScam]);if(S.money<15e5)a.push(["bank",L.warnM]);if(S.happy<30)a.push(["app",L.warnH]);return a};
const warnings=()=>{const L=t();return (S.money<15e5?`<div class="warn">${L.warnM}</div>`:"")+(S.happy<30?`<div class="warn">${L.warnH}</div>`:"")};

// ---------- main screens ----------
const rules=()=>`<div class="card"><h3>${t().rules}</h3>${t().rl.map(r=>`<p class="mute">${r}</p>`).join("")}</div>`;
const seg=(a,names,cur)=>`<div class="row left">${names.map((n,i)=>`<button data-a="${a}" data-v="${i}" aria-pressed="${cur===i}">${n}</button>`).join("")}</div>`;
function pageName(){const L=t();return{menu:[L.title,eraName(S.era)],start:["Normal",eraName(S.era)],riot:["Riot Control",eraName(S.era)],time:["Time Machine",eraName(S.era)],online:[Online.text().title,"Online"],log:["Update log","v"+LOG[0][0]]}[S.view]||[esc(S.country),`${L.day} ${S.day} · ${eraName(S.era)}`]}
function topbar(){const L=t(),[a,b]=pageName(),home=S.view==="menu";$("#top").innerHTML=`<div class="tb">${home?`<span class="logo"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10"/></svg></span>`:`<button class="icb" data-a="menu" aria-label="${L.mm}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7M5 10v10h5v-6h4v6h5V10"/></svg></button>`}<strong><span>${a}</span><small>${b}</small></strong><div class="row">
<button class="icb" data-a="dark" aria-label="${L.theme}">${isDark()?SUN:MOON}</button><button class="icb" data-a="music" aria-label="${L.musicBtn}" aria-pressed="${PR.music}">${NOTE}</button><button class="icb" data-a="sound" aria-label="${L.sound}" >${PR.sound?SND:MUTE}</button><button class="icb" data-a="open" data-v="set" aria-label="${L.set}">${GEAR}</button></div></div>`}
function render(anim){applyEra();const L=t(),e=anim?"enter":"";document.documentElement.lang=S.lang;topbar();let h="";
if(S.view==="menu")h=menuView();
else if(S.view==="online")h=`<div id="online"></div>`;
else if(S.view==="log")h=logView();
else if(S.view==="time")h=timeView();
else if(S.view==="riot")h=`<div id="riot"></div>`;
else if(S.view==="start"){h=`<div class="col narrow ${e}">${svg(palace(),L.title)}<h1>${L.title}</h1><p>${L.intro}</p>
${saved&&saved.view!=="start"&&(saved.view!=="end"||(saved.term===1&&!saved.report?.over&&saved.lv!==3&&saved.lv!==4&&saved.vote?.won!==false))?`<button class="primary" data-a="cont">${L.cont} (${L.day} ${saved.day})</button>`:""}
${PR.best?`<p class="mute">${L.best}: <strong>${PR.best.rank}</strong>, ${PR.best.happy}%, ${zp(PR.best.money)}</p>`:""}
${PR.bestDays?`<p class="mute">${L.bestDays.replace("{d}",PR.bestDays)}</p>`:""}
${Avatar.editor()}<div class="card"><label>${L.pname}<input type="text" id="nm" maxlength="24" value="${esc(S.name)}" placeholder="Budi"></label>
<label>${L.country}<input type="text" id="ct" maxlength="24" value="${esc(S.country)}" placeholder="Zenovia"></label>
<strong>${L.level}</strong>${modeCards()}${Min.cards()}${S.lv===5?`<label>${L.days}: <span id="cd">${S.cdays}</span><input type="range" id="cdays" min="1" max="60" value="${S.cdays}"></label><strong>${L.crisisQ}</strong>${seg("cc",[L.yes,L.no],S.ccrisis?0:1)}`:""}<button class="primary" data-a="start">${L.start}</button></div>${rules()}</div>`}
else if(S.view==="day"){const ev=EV[S.deck[S.day-1]],after=S.choice===null?null:S.money+income()-total()-cost(S.choice);
h=`<div class="desk ${e}"><div class="col">${warnings()}${Chain.note()}${offerCard()}<div class="card">${isCrisis()?`<div class="alert">${L.crisis}</div>`:""}${scenePic(S.deck[S.day-1],ev[li()])}<span class="mute">${L.news}</span><h2>${ev[li()]}</h2><p class="mute">${L.pick}</p>
${S.order.map((k,n)=>`<button class="choice" data-a="ch" data-v="${k}" aria-pressed="${S.choice===k}"><kbd>${n+1}</kbd><span>${ev[2+k][li()]}</span><small>${cost(k)<0?L.get+" "+zp(-cost(k)):zp(cost(k))}</small></button>`).join("")}
${after===null?"":`<div class="row"><span class="mute">${L.after}</span><strong style="color:${after<=0?"var(--bad)":"inherit"}">${zp(after)}</strong></div>`}
<button class="primary" data-a="end" ${S.choice===null?"disabled":""}>${S.choice===null?L.need:L.end}</button></div></div>
<div class="col"><div class="card"><div class="row"><h2>${L.day} ${S.day}/${inf()?"∞":ndays()}</h2><span class="head">${Avatar.pic(Avatar.code)}<span>${L.pres} <strong>${esc(S.name)}</strong>${S.term===2?`<br><span class="tag ok">${li()?"Term":"Periode"} 2</span>`:""}</span></span></div>${(S.min||[]).length?`<p class="mute">🤝 ${S.min.map(i=>MINISTERS[i].name[li()]).join(", ")}</p>`:""}
${inf()?"":`<div class="days" style="gap:${ndays()>20?1:4}px">${Array.from({length:ndays()},(_,d)=>`<span class="${d<S.day?"on":""}"></span>`).join("")}</div>`}
<span class="mute">${L.treasury}</span><span class="money" id="money">${zp(S.money)}</span>
<div class="stats"><div class="stat"><span class="mute">${L.income}</span><b>+${zp(income())}</b></div><div class="stat"><span class="mute">${L.spend}</span><b>-${zp(total())}</b></div></div><div class="row"><span class="mute">${L.status}</span><strong>${L.stn[stIdx(avg())]} · ${avg()}</strong></div><button data-a="open" data-v="chat">${L.chat}${pending()?` (${pending()})`:""}</button></div>
<div class="card"><h3>${L.mine}</h3>${S.prog.some(p=>p.on)?S.prog.map((p,i)=>p.on?`<div class="head">${catIcon(i)}<div><strong>${esc(pname(i))}</strong><br><span class="mute">${zp(p.budget)}</span> ${zoneTag(p.budget)}</div></div>`:"").join(""):`<p class="mute">${L.none}</p>`}
<button data-a="open" data-v="maker">${L.maker}</button></div><button data-a="give">${arm?L.sure:L.give}</button></div></div>`}
else if(S.view==="report"){const r=S.report;h=`<div class="col narrow ${e}"><div class="card">${svg(reportPic())}<h2>${L.report} ${S.day}</h2>
<div class="row"><span>${L.incomeR}</span><strong>+${zp(r.inc)}</strong></div><div class="row"><span>${L.progR}</span><strong>-${zp(r.spend)}</strong></div><div class="row"><span>${L.decR}</span><strong>${r.cost>0?"-":"+"}${zp(Math.abs(r.cost))}</strong></div>
<div class="row"><span>${L.left}</span><span class="money">${zp(S.money)}</span></div><p>${L.check}</p>
<div class="row left"><button data-a="open" data-v="app">${L.app}</button><button data-a="open" data-v="stats">${L.stats}</button></div>
<button class="primary" data-a="next">${S.day>=ndays()||r.over?L.finish:L.next}</button></div></div>`}
else{const over=S.report.over,rk=rank(S.happy,S.money);const party=!over&&!sandbox()&&(rk==="A+"||rk==="A");
h=`<div class="col narrow ${e}">${party&&anim?confetti():""}<div class="card" style="text-align:center">${svg(endPic(over,S.happy))}<h2>${over?L.over:L.result}</h2>${over?`<p>${L[over]}</p>`:`<div class="rank">${rk}</div><p>${L.rankMsg[rk]}</p>`}
<p><strong>${L.pres} ${esc(S.name)}, ${esc(S.country)}</strong></p><p>${L.happy}: <strong>${S.happy}%</strong><br>${L.treasury}: <strong>${zp(S.money)}</strong></p>${summary()}${over?"":Election.card()}<button class="${S.vote?.won||Election.can()?"":"primary"}" data-a="again">${L.again}</button><button data-a="copy">${L.copy}</button></div>
<div class="card">${chart(S.hist,100,85,L.chHappy,v=>Math.round(v))}</div>${rules()}</div>`}
$("#app").innerHTML=h;if(S.view==="riot")Riot.show();if(S.view==="online")Online.show();Online.lock();syncRoute();FX.scene(S.era);if(S.view==="day")FX.newDay(S.lv+":"+S.term+":"+S.day+":"+S.seed,`${L.day} ${S.day}`,isCrisis());
dock();countUp();
drawLang();drawPhone();
if(!lobby()){saved=clone(S);store("ps-save4",S)}store("ps-pref",PR)}
function drawLang(){const x=$("#lang");if(picked&&!PR.tut&&S.view==="day"){S.tut=S.tut||0;return drawTut()}x.hidden=picked;if(picked)return;x.innerHTML=`<div class="card" role="dialog" aria-label="Pilih bahasa / Choose language"><h2>Pilih bahasa<br>Choose language</h2>
<button data-a="pick" data-v="id"><svg viewBox="0 0 48 32" aria-hidden="true"><rect width="48" height="16" fill="#d8202f"/><rect y="16" width="48" height="16" fill="#fff"/></svg>Bahasa Indonesia</button>
<button data-a="pick" data-v="en"><svg viewBox="0 0 48 32" aria-hidden="true"><rect width="48" height="32" fill="#1d3a7a"/><path d="M0 0 48 32M48 0 0 32" stroke="#fff" stroke-width="6"/><path d="M24 0V32M0 16H48" stroke="#fff" stroke-width="10"/><path d="M24 0V32M0 16H48" stroke="#c8102e" stroke-width="6"/></svg>English</button></div>`}

// ---------- phone ----------
const progFields=()=>S.prog.map((p,i)=>{const L=t();return `<div class="card"><div class="head">${catIcon(i)}<div><h3>${L.cat[i]}</h3>${p.on?`<span class="tag ok">${L.running}: ${esc(pname(i))}</span>`:""}</div></div>
<label>${L.prog}<input type="text" id="pn${i}" data-pn="${i}" maxlength="30" value="${esc(p.name)}" placeholder="${esc(L.def[i])}"></label>
<input type="range" id="pb${i}" data-pb="${i}" min="0" max="900000" step="10000" value="${p.budget}" aria-label="${L.cat[i]}">
<div class="row"><strong id="v${i}">${zp(p.budget)}</strong><span id="z${i}">${zoneTag(p.budget)}</span></div>
<button class="${p.on?"":"primary"}" data-a="toggle" data-v="${i}">${p.on?L.stop:L.make}</button></div>`}).join("");
function tips(){const L=t(),a=[];S.prog.forEach((p,i)=>{if(p.on&&zone(p.budget)!=="ok")a.push(L.tipBad.replace("{p}",pname(i)))});
const n=S.prog.filter(p=>p.on).length;if(!n)a.push(L.tipNone);else if(n<3)a.push(L.tipMore);
a.push(S.money<15e5?L.tipPoor:S.money>5e6?L.tipRich:L.tipUnder);a.push(S.happy>85?L.tipHappy:L.tipSad);return a}
const PAGES={
app(L){const col=hcol(S.happy),msgs=S.prog.flatMap((p,i)=>p.on?[L[{ok:"good",low:"bad",high:"waste"}[zone(p.budget)]][(S.day+i)%2].replace("{p}",pname(i))]:[]);
if(!msgs.length)msgs.push(L.wait);if(S.last!==null)msgs.unshift(L.dec[S.last]);
return `<div style="width:84px;align-self:center">${face(S.happy)}</div><span class="mute" style="text-align:center">${L.happy}</span><div class="big" style="color:${col}">${S.happy}%</div><div class="bar"><b style="width:${S.happy}%;background:${col}"></b></div>
<h3>${L.voices}</h3>${msgs.map(m=>`<div class="card say">${face(S.happy)}<span>${esc(m.replace("{n}",S.name))}</span></div>`).join("")}`},
maker(L){return `<p class="mute">${L.makerHint}</p><button data-a="safe">${L.safe}</button><p class="mute">${L.treasury}: ${zp(S.money)}. ${L.income}: ${zp(income())}</p>${progFields()}`},
stats:statsPage,
chat:chatPage,
sbx(L){return [["add",L.add],["up",L.up],["down",L.down],["crisis",L.tCrisis],["scam",L.tScam],["aid",L.tOffer],["menu",L.menu]].map(([v,n])=>`<button data-a="sbx" data-v="${v}">${n}</button>`).join("")},
bank(L){const inn=S.log.reduce((s,r)=>s+r.inc+Math.max(0,-r.cost),0),out=S.log.reduce((s,r)=>s+r.spend+Math.max(0,r.cost),0);
return `<span class="money">${zp(S.money)}</span><div class="stats"><div class="stat"><span class="mute">${L.total}</span><b>${zp(inn)}</b></div><div class="stat"><span class="mute">${L.out}</span><b>${zp(out)}</b></div></div>${S.extra.length?`<h3>${L.extra}</h3>${S.extra.map(x=>`<div class="row"><span>${L.day} ${x.day} · ${esc(x.label)}</span><strong class="tag ${x.amt>0?"ok":"no"}">${x.amt>0?"+":"-"}${zp(Math.abs(x.amt))}</strong></div>`).reverse().join("")}`:""}<h3>${L.ledger}</h3>
${S.log.length?S.log.map((r,i)=>`<div class="card"><strong>${L.day} ${i+1}</strong><div class="row"><span>${L.incomeR}</span><span>+${zp(r.inc)}</span></div><div class="row"><span>${L.progR}</span><span>-${zp(r.spend)}</span></div><div class="row"><span>${L.decR}</span><span>${r.cost>0?"-":"+"}${zp(Math.abs(r.cost))}</span></div></div>`).reverse().join(""):`<p class="mute">${L.empty}</p>`}`},
press(L){return S.log.length?S.log.map((r,i)=>{const ev=EV[r.ev];return `<div class="card">${scenePic(r.ev,ev[li()])}<span class="mute">${L.day} ${i+1}</span><h3>${ev[li()]}</h3><p>${esc(L.headline.replace("{n}",S.name))}: ${ev[2+r.k][li()]}.</p></div>`}).reverse().join(""):`<p class="mute">${L.empty}</p>`},
tax(L){return `<p class="mute">${L.taxHint}</p>${seg("tax",L.taxes,S.tax)}<div class="stats"><div class="stat"><span class="mute">${L.income}</span><b>${zp(income())}</b></div><div class="stat"><span class="mute">${L.perDayH}</span><b>${TAX[S.tax].h>0?"+":""}${TAX[S.tax].h}</b></div></div>`},
music:musicPage,
cal(L){const n=inf()?Math.ceil(S.day/28)*28:ndays(),from=inf()?n-28:0;const next=S.deck.findIndex((e,i)=>i>=S.day-1&&CRISIS.has(e));
return `<div class="card"><strong>${next<0?L.noCrisis:next===S.day-1?L.crisisNow:L.crisisIn.replace("{n}",next-S.day+1)}</strong></div><div class="cal">${Array.from({length:n-from},(_,i)=>{const d=from+i+1;return `<span class="${d===S.day?"now":d<S.day?"done":CRISIS.has(S.deck[d-1])?"bad":""}">${d}</span>`}).join("")}</div><p class="mute">${L.calHint}</p>`},
note(L){return `<label>${L.noteL}<textarea id="notes" maxlength="2000" placeholder="${L.noteP}">${esc(PR.notes||"")}</textarea></label><p class="mute">${L.noteS}</p>`},
adv(L){return `${svg(sky("#cfe8ee","#9bbf9a")+man(160,88,"#178a9c","happy"))}<h3>${L.tips}</h3>${tips().map(m=>`<div class="card">${esc(m)}</div>`).join("")}`},
ach(L){return L.achs.map((a,i)=>`<div class="card say ${PR.ach.includes(i)?"":"locked"}">${appIco("ach")}<span><strong>${a[0]}</strong><br><span class="mute">${a[1]}</span></span></div>`).join("")},
set(L){return `<div class="card"><strong>${li()?"UI style":"Gaya tampilan"}</strong>${seg("style",["Normal","Pixel",li()?"Classic":"Klasik"],PR.style||0)}<strong>${li()?"Reduce animation":"Kurangi animasi"}</strong>${seg("lite",[L.on,L.off],PR.lite?0:1)}<p class="mute">${li()?"Turn on if the game lags.":"Nyalakan kalau game terasa lag."}</p><strong>${L.language}</strong>${seg("lang",["Indonesia","English"],li())}<strong>${L.theme}</strong>${seg("theme",L.themes,PR.theme)}<strong>${L.quick}</strong>${seg("quick",[L.on,L.off],PR.quick?0:1)}<strong>${L.musicBtn}</strong>${seg("mus",[L.on,L.off],PR.music?0:1)}<strong>${L.sound}</strong>${seg("snd",[L.on,L.off],PR.sound?0:1)}<strong>${L.text}</strong>${seg("size",L.sizes,PR.big?1:0)}</div>
<div class="card"><h3>${L.help}</h3>${L.helps.map(x=>`<p class="mute">${x}</p>`).join("")}<p class="mute">${L.saved}</p>${S.view==="day"?`<button data-a="give">${arm?L.sure:L.give}</button>`:""}${lobby()?"":`<button data-a="restart">${arm?L.sure:L.restart}</button><button data-a="menu">${L.mm}</button>`}${true?"":`<button data-a="restart">${arm?L.sure:L.restart}</button>`}</div>`}};
function drawPhone(){const v=$("#veil");v.hidden=!phone;if(!phone)return;const L=t(),home=phone==="home",page=phone+room,keep=v.dataset?.page===page?v.querySelector?.(".screen")?.scrollTop:0;
const keys=lobby()?["music","set"]:Object.keys(APPS).filter(k=>k!=="sbx"||sandbox());
const body=home?`${notes().length&&!lobby()?`<strong>${L.notif}</strong>${notes().map(([k,n])=>`<button class="chatrow" data-a="open" data-v="${k}"><span></span><span>${n}</span></button>`).join("")}`:""}<div class="apps">${keys.map(k=>`<button class="app" data-a="open" data-v="${k}">${appIco(k)}<span>${L[k]}${k==="chat"&&pending()?` (${pending()})`:""}</span></button>`).join("")}</div>`:`<h2>${L[phone]}</h2>${PAGES[phone](L)}`;gid=gid%1000;
const now=new Date();
v.innerHTML=`<div class="phone${S.era==="past"?" desk1942":""}" role="dialog" aria-label="${L.phone}"><div class="status"><span>${S.era==="past"?(li()?"President's desk · 1942":"Meja Presiden · 1942"):String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0")}</span><span>${lobby()?"":L.day+" "+S.day}</span></div><div class="screen ${home?"wall":""}">${body}</div>
<div class="nav">${home?"<span></span>":`<button data-a="home">${L.back}</button>`}<button data-a="close">${L.close}</button></div></div>`;
if(v.dataset)v.dataset.page=page;const sc=v.querySelector?.(".screen");if(sc)sc.scrollTop=keep}

// ---------- rules of play ----------
function endDay(){if(S.choice===null)return;const spend=total(),k=S.choice,cs=cost(k),inc=income(),ev=S.deck[S.day-1];
let d=(isCrisis()?[5,1,-8]:[3,1,-4])[k]+TAX[S.tax].h+LV[S.lv].drift+(S.term===2?-1:0);S.prog.filter(p=>p.on).forEach(p=>{const z=zone(p.budget);d+=z==="ok"?1:z==="low"?-3:-2});
d=Min.happy(d,k);S.happy=Math.max(0,Math.min(100,Math.round(S.happy+d)));Chain.after(ev,k);S.money+=inc-spend-cs;S.last=k;S.hist.push(S.happy);S.mh.push(S.money);
S.log.push({inc,spend,cost:cs,ev,k});S.unread++;
S.report={inc,spend,cost:cs,over:dead()};S.offer=null;S.report={...S.report};S.view="report";
beep(...(k===0?[520,780]:k===1?[440,520]:[300,220]));
if(sandbox())return;if(CORRUPT.has(ev)&&k===0)award(0);if(S.prog.every(p=>p.on))award(1);if(S.money>=8e6)award(2);if(S.happy===100)award(3)}
function finish(){S.view="end";if(sandbox())return;if(endless())PR.bestDays=Math.max(PR.bestDays,S.log.length);if(S.report.over)return beep(330,260,196);if(endless()||S.lv===5)return;const r=rank(S.happy,S.money),o=["D","C","B","A","A+"];
if(!PR.best||o.indexOf(r)>o.indexOf(PR.best.rank))PR.best={rank:r,happy:S.happy,money:S.money};
beep(523,659,784,1046);if(Online.submit)Online.submit();if(S.lv===2&&r[0]==="A")unlockTM();if(r==="A+")award(4);if(S.lv===2&&r!=="D")award(5)}

document.addEventListener("input",e=>{const d=e.target.dataset;
if(e.target.id==="nm")S.name=e.target.value;if(e.target.id==="ct")S.country=e.target.value;
if(d.pn!==undefined)S.prog[d.pn].name=e.target.value;
if(e.target.id==="cdays"){S.cdays=+e.target.value;$("#cd").textContent=S.cdays}
if(e.target.id==="notes"){PR.notes=e.target.value;store("ps-pref",PR)}
if(d.vol!==undefined){PR.vol=+e.target.value;if(bgm)bgm.out.gain.value=PR.vol/60;store("ps-pref",PR)}
if(d.pb!==undefined){const i=+d.pb,b=+e.target.value;S.prog[i].budget=b;$("#v"+i).textContent=zp(b);$("#z"+i).innerHTML=zoneTag(b)}});
document.addEventListener("click",e=>{const el=e.target.closest("[data-a]");if(!el||el.disabled)return;const a=el.dataset.a,v=el.dataset.v;
if(a==="pt"){const x=$("#pt");if(x)x.textContent=v;return}
if(a!=="restart"&&a!=="give")arm=false;
if(a==="room"){room=v;return drawPhone()}
if(a==="open"){phone=v;room=null;if(v==="app")S.unread=0;beep(700);return render()}
if(a==="home"&&room!==null){room=null;return drawPhone()}
if(a==="home"||a==="close"){phone=a==="home"?"home":null;room=null;return render()}
if(a==="pick"){S.lang=v;picked=true}else if(a==="lang")S.lang=+v?"en":"id";
if(a==="pick"||a==="lang")PR.lang=S.lang;
else if(a==="dark")PR.theme=isDark()?1:2;else if(a==="theme")PR.theme=+v;else if(a==="sound")PR.sound=!PR.sound;else if(a==="snd")PR.sound=v==="0";else if(a==="music")PR.music=!PR.music;else if(a==="mus")PR.music=v==="0";else if(a==="offer")answerOffer(v==="1");else if(a==="ask")askHelp(+v);else if(a==="pay")answerScam(+v,true);else if(a==="block")answerScam(+v,false);
else if(a==="sbx"){if(v==="add")money("Sandbox",5e6);else if(v==="up"||v==="down")S.happy=Math.max(0,Math.min(100,S.happy+(v==="up"?10:-10)));else if(v==="crisis"){S.deck[S.day-1]=POOL[S.era][1][rnd(POOL[S.era][1].length)];S.choice=null;S.view="day";phone=null}else if(v==="scam"){makeScam();toast(t().newScam)}else if(v==="aid"){makeOffer();S.view="day";phone=null}else{const o=S;S=fresh(o.lang,o.era);S.name=o.name;S.country=o.country;phone=null;saved=null;store("ps-save4",null)}}
else if(a==="track"){PR.track=+v;PR.music=true}else if(a==="tut"){S.tut=(S.tut||0)+1;if(S.tut>2){PR.tut=true}}
else if(a==="quick")PR.quick=v==="0";else if(a==="safe"){const c=LV[S.lv];S.prog.forEach(p=>p.budget=Math.round((c.lo+c.hi)/2e4)*1e4)}
else if(a==="give"){if(!arm){arm=true;return render()}arm=false;S.report={over:"quit"};phone=null;finish()}
else if(a==="copy"){const L=t(),m=`${L.title}: ${S.name}, ${S.country}. ${L.lv[S.lv]}, ${L.survived}: ${S.log.length}, ${L.happy}: ${S.happy}%, ${L.treasury}: ${zp(S.money)}`;const no=()=>toast(L.copyFail);try{navigator.clipboard.writeText(m).then(()=>toast(L.copied),no)}catch(e){no()}return}
else if(a==="president"){S.view="start"}else if(a==="time"){S.view="time"}else if(a==="online"){S.view="online";S.era="now"}else if(a==="log"){S.view="log"}else if(a==="era"){if(v!==S.era){FX.wormhole(S.era,v,()=>{S.era=v;S.view="menu";render(true);scrollTo(0,0);toast(eraName(v))});return}S.view="menu"}else if(a==="riot"){Riot.reset();S.view="riot"}else if(a==="menu"){S.view="menu";phone=null;Riot.reset()}else if(a==="cc")S.ccrisis=v==="0";
else if(a==="size")PR.big=v==="1";
else if(a==="min")Min.toggle(+v);else if(a==="av"){const[k,n]=v.split(":");Avatar.set(k,+n);Avatar.open=true;if(Online.submit)Online.avatar()}else if(a==="avopen"){Avatar.open=!Avatar.open;return}else if(a==="vote")Election.run();else if(a==="term2")Election.next();
else if(a==="style")PR.style=+v;else if(a==="lite")PR.lite=v==="0";
else if(a==="lv")S.lv=+v;else if(a==="tax")S.tax=+v;else if(a==="toggle")S.prog[v].on=!S.prog[v].on;
else if(a==="cont"){const l=S.lang;S=Object.assign(fresh(l),clone(saved),{lang:l});applyEra()}
else if(a==="start"){const o=S;S=Object.assign(fresh(o.lang,o.era),{name:o.name,country:o.country,lv:o.lv,cdays:o.cdays,ccrisis:o.ccrisis,min:o.min||[],view:"start"});S.name=S.name.trim()||"Budi";S.country=S.country.trim()||"Zenovia";S.money=LV[S.lv].money;S.happy=LV[S.lv].happy;S.hist=[S.happy];S.mh=[S.money];S.deck=buildDeck();S.view="day";newDay()}
else if(a==="ch")S.choice=+v;else if(a==="end"){endDay();if(PR.quick&&S.view==="report"){const m=t().summary.replace("{d}",S.day).replace("{m}",zp(S.money));if(S.day>=ndays()||S.report.over)finish();else{S.day++;S.view="day";newDay();toast(m)}}}
else if(a==="next"){if(S.day>=ndays()||S.report.over)finish();else{S.day++;S.view="day";newDay()}}
else if(a==="restart"&&!arm){arm=true;return drawPhone()}
if(a==="again"||a==="restart"){const o=S;S=fresh(o.lang,o.era);S.view="start";S.cdays=o.cdays;S.ccrisis=o.ccrisis;S.name=o.name;S.country=o.country;S.lv=o.lv;S.min=o.min||[];phone=null;saved=null;arm=false;store("ps-save4",null)}
checkDead();applyPrefs();music();if(["ch","toggle","tax","lv"].includes(a))beep(600);
const move=["menu","online","log","time","era","president","riot","start","cont","end","next","again","restart","give","term2"].includes(a);render(move);if(move)scrollTo(0,0)});
document.addEventListener("keydown",e=>{if(!picked||!$("#lang").hidden||e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT"||e.repeat)return;const press=s=>document.querySelector(s)?.click();
if(e.key==="Escape"&&phone){phone=null;render()}else if(!phone&&!lobby()){if(e.key==="p"||e.key==="P"){phone="home";drawPhone()}
else if(S.view==="day"&&"123".includes(e.key)){S.choice=S.order[+e.key-1];render()}
else if(e.key==="Enter"&&e.target.tagName!=="BUTTON"){e.preventDefault();press('[data-a="end"],[data-a="next"]')}}});
const ROUTES={menu:"",start:"normal",riot:"riot-control",time:"time-machine",online:"friends",log:"update-log",day:"normal",report:"normal",end:"normal"};
const PAGE=window.SITE_PAGE,BASE_PATH=PAGE===undefined?null:new URL(window.SITE_ROOT,location.href).pathname;
const pageView=p=>Object.keys(ROUTES).find(k=>ROUTES[k]===p)||"menu";
function enterView(v){if(v==="riot")Riot.reset();if(v==="online")S.era="now";S.view=v}
let routing=false;
function syncRoute(){if(BASE_PATH===null||routing)return;const r=ROUTES[S.view],path=BASE_PATH+(r?r+"/":"");if(location.pathname===path||location.pathname===path+"index.html")return;try{history.pushState(null,"",path)}catch(e){}}
addEventListener("popstate",()=>{if(BASE_PATH===null)return;const p=location.pathname.slice(BASE_PATH.length).replace(/index\.html$/,"").replace(/\/$/,"");phone=null;routing=true;enterView(pageView(p));render(true);routing=false});
if(PAGE){enterView(pageView(PAGE));if(PR.lang){S.lang=PR.lang;picked=true}}
applyPrefs();render();if(load("ps-banned"))Online.boot();
