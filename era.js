// Time machine content: the past (1942) and the future (3072).
// Event: [id title, en title, [best id,en], [middle], [worst], picture, crisis?, corruption?]
const ERAS={
past:{year:1942,name:["Masa Lalu · 1942","The Past · 1942"],desc:["Zaman Perang Dunia II. Radio, telegram, dan jatah makanan.","The World War II years. Radio, telegrams and food rations."],nb:["Kerajaan Valtora","Republik Bremen","Uni Kestrel"],chat:["Telegraf","Telegraph"],
def:[["Sekolah Rakyat","Dapur Umum","Palang Merah"],["People's School","Soup Kitchen","Relief Corps"]],
ev:[
["Jatah roti menipis","Bread rations are running low",["Bagikan jatah merata dan tanam kebun kota","Share rations fairly and plant city gardens"],["Kurangi jatah semua orang","Cut everyone's ration"],["Biarkan pasar gelap mengatur","Let the black market decide"],"bread"],
["Pengungsi perang berdatangan","War refugees are arriving",["Bangun penampungan dan beri makan","Build shelters and feed them"],["Buka gudang tua untuk mereka","Open an old warehouse"],["Tutup gerbang kota","Close the city gates"],"tent"],
["Siaran radio negara mati","The state radio went silent",["Perbaiki menara dan beri kabar jujur","Repair the tower and share honest news"],["Kirim kabar lewat koran","Send news by newspaper"],["Biarkan rumor beredar","Let rumors spread"],"radio"],
["Pabrik kehabisan batu bara","Factories are out of coal",["Beli batu bara dan lindungi pekerja","Buy coal and protect workers"],["Gilir jam kerja","Rotate work shifts"],["Liburkan tanpa upah","Send workers home unpaid"],"factory"],
["Surat dari prajurit tertahan","Soldiers' letters are stuck",["Tambah kereta pos","Add mail trains"],["Kirim sebulan sekali","Deliver once a month"],["Abaikan surat","Ignore the mail"],"letter"],
["Obat di rumah sakit habis","Hospitals are out of medicine",["Kirim obat dan perawat","Send medicine and nurses"],["Obati yang paling parah dulu","Treat the worst cases first"],["Suruh pasien pulang","Send patients home"],"medic"],
["Jalur kereta rusak","The railway line is damaged",["Perbaiki seluruh jalur","Repair the whole line"],["Tambal sementara","Patch it for now"],["Hentikan semua kereta","Stop all trains"],"rail"],
["Pejabat menimbun jatah makanan","An official is hoarding rations",["Adili dan bagikan timbunannya","Prosecute and share the stock"],["Tegur diam-diam","Warn him quietly"],["Pura-pura tidak tahu","Look away"],"bread",0,1],
["Sirene serangan udara berbunyi","Air raid sirens are sounding",["Arahkan warga ke bunker","Guide people into shelters"],["Padamkan lampu kota","Black out the city"],["Anggap latihan","Call it a drill"],"planes",1],
["Mata-mata menyadap sandi negara","A spy is reading our codes",["Ganti sandi dan selidiki","Change the codes and investigate"],["Hentikan pesan sementara","Pause all messages"],["Biarkan saja","Do nothing"],"radio",1],
["Musim dingin paling parah","The harshest winter in decades",["Bagikan selimut dan bahan bakar","Hand out blankets and fuel"],["Buka balai hangat","Open warming halls"],["Suruh warga bertahan","Tell people to endure"],"snow",1]],
scam:[
{who:["Pedagang Pasar Gelap","Black Market Trader"],msg:["Saya punya 100 truk gula murah. Bayar dulu 500.000 ZP.","I have 100 trucks of cheap sugar. Pay 500,000 ZP first."],yes:["Bayar dulu","Pay first"],loss:5e5,tip:["Periksa barangnya sebelum membayar.","Inspect the goods before paying."]},
{who:["Telegram tanpa nama","Unsigned telegram"],msg:["DARURAT STOP KIRIM 800.000 ZP KE PELABUHAN STOP RAHASIA","URGENT STOP SEND 800,000 ZP TO HARBOR STOP SECRET"],yes:["Kirim dana","Send the money"],loss:8e5,tip:["Pesan mendesak dan rahasia harus dicek ulang.","Check urgent secret orders twice."]},
{who:["Penjual Obligasi","Bond Seller"],msg:["Obligasi emas, untung tiga kali lipat dalam seminggu!","Gold bonds, triple your money in a week!"],yes:["Beli obligasi","Buy bonds"],loss:6e5,tip:["Untung yang terlalu besar itu mencurigakan.","Huge quick profit is suspicious."]}]},
future:{year:3072,name:["Masa Depan · 3072","The Future · 3072"],desc:["Kota terapung, robot, dan koloni di Mars.","Floating cities, robots and Mars colonies."],nb:["Koloni Mars","Federasi Europa","Kota Orbit Nova"],chat:["HoloChat","HoloChat"],
def:[["Akademi Neuro","Pangan Sintetis","Dana Android"],["Neuro Academy","Synth Food","Android Fund"]],
ev:[
["Robot pelayan mogok kerja","Service robots are on strike",["Berunding dan beri hak robot","Negotiate and grant robot rights"],["Perbarui programnya","Update their software"],["Matikan semua robot","Switch every robot off"],"robot"],
["Kubah oksigen bocor","The oxygen dome is leaking",["Ganti seluruh panel kubah","Replace all dome panels"],["Tambal yang bocor","Patch the leak"],["Bagikan masker saja","Just hand out masks"],"dome"],
["Mesin cetak makanan rusak","Food printers have failed",["Perbaiki dan buka kebun hidroponik","Fix them and open hydroponic farms"],["Bagikan pil nutrisi","Hand out nutrient pills"],["Suruh warga menunggu","Tell people to wait"],"bread"],
["Jalur mobil terbang macet total","Flying car lanes are gridlocked",["Bangun jalur langit baru","Build new sky lanes"],["Atur jadwal terbang","Schedule flight times"],["Larang semua terbang","Ground everyone"],"cars"],
["Sekolah hologram mati","Hologram schools are offline",["Pasang server pendidikan baru","Install new school servers"],["Kirim guru ke rumah","Send teachers to homes"],["Liburkan setahun","Cancel the school year"],"holo"],
["Virus memori menyebar","A memory virus is spreading",["Vaksin neuro gratis","Free neuro vaccines"],["Karantina distrik","Quarantine the district"],["Sembunyikan datanya","Hide the data"],"medic"],
["Petani bulan gagal panen","Moon farmers lost their crop",["Kirim lampu tumbuh dan ganti rugi","Send grow lamps and payouts"],["Beri pinjaman","Offer loans"],["Impor saja","Just import"],"dome"],
["Menteri menjual data warga","A minister is selling citizen data",["Adili dan lindungi data","Prosecute and protect the data"],["Beri peringatan","Issue a warning"],["Hapus beritanya","Delete the news"],"holo",0,1],
["AI kota mengambil alih lampu","The city AI took over the grid",["Panggil ahli dan atur ulang dengan aman","Call experts and reset it safely"],["Cabut listrik distrik","Cut district power"],["Turuti semua maunya","Obey the AI"],"robot",1],
["Asteroid mendekat","An asteroid is approaching",["Kirim kapal pembelok asteroid","Launch a deflector ship"],["Evakuasi ke bunker","Evacuate to bunkers"],["Berharap meleset","Hope it misses"],"asteroid",1],
["Badai matahari","A massive solar storm",["Aktifkan perisai dan bantu warga","Raise shields and help people"],["Matikan satelit","Shut down satellites"],["Abaikan peringatan","Ignore the warning"],"asteroid",1]],
scam:[
{who:["Klon Presiden Mars","Mars President clone"],msg:["Ini hologram asliku. Transfer 700.000 ZP, jangan bilang siapa-siapa.","This is my real hologram. Send 700,000 ZP and tell no one."],yes:["Transfer","Send it"],loss:7e5,tip:["Hologram bisa dipalsukan. Cek lewat jalur resmi.","Holograms can be faked. Use an official channel."]},
{who:["BankQuantum-Support"],msg:["Akun kas akan dihapus. Pindai retina Anda di tautan ini.","The treasury account will be erased. Scan your retina at this link."],yes:["Pindai retina","Scan retina"],loss:9e5,tip:["Jangan serahkan data biometrik lewat pesan.","Never give biometrics through a message."]},
{who:["Lahan Saturnus","Saturn Real Estate"],msg:["Beli cincin Saturnus, harga promo 500.000 ZP!","Buy a ring of Saturn, only 500,000 ZP!"],yes:["Beli","Buy"],loss:5e5,tip:["Cek kepemilikan sebelum membeli.","Check ownership before buying."]}]}};
function eraScene(kind,mood){const x=160,A={
bread:()=>[120,160,200].map((p,i)=>EL(p,98-(i%2)*8,22,12,"#d99a45")+P(`M${p-10} ${94-(i%2)*8}l5 8M${p} ${92-(i%2)*8}l5 8`,"none","#f6d79b",3)).join(""),
tent:()=>P("M90 118L140 62L190 118Z","#8a8a62")+P("M140 62L190 118h-34Z","#0003")+P("M180 118L220 74L260 118Z","#a09a74"),
radio:()=>R(115,62,90,56,"#7a5236",10)+C(142,90,18,"#d8c9a3")+R(168,74,28,8,"#e9dcc0")+C(182,100,6,"#2b2b2b")+P("M195 62l20-30","none","#555",3)+P("M222 30q10 10 0 20M232 22q18 18 0 36","none","#b3362b",3),
factory:()=>R(100,70,120,48,"#8a6a5a")+P("M100 70l30-18v18l30-18v18l30-18v18Z","#77584a")+R(195,30,16,40,"#5c463b")+cloud(215,22,.9,"#777"),
letter:()=>R(112,58,96,60,"#f6eed8",5)+P("M112 60l48 34 48-34","none","#a8905e",3)+C(160,94,9,"#b3362b"),
medic:()=>R(120,55,80,63,"#fff",8)+R(150,68,20,40,"#d9362b")+R(140,78,40,20,"#d9362b"),
rail:()=>P("M20 112h120M180 126h120M20 126h110M190 112h110","none","#444",4)+Array.from({length:14},(_,i)=>R(24+i*20+(i>6?14:0),108,6,22,"#6d533a")).join("")+P("M148 100l20 40","none","#b3362b",5),
planes:()=>plane(100,38,1.8,"#333a42")+plane(190,58,1.4,"#333a42")+plane(250,28,1.1,"#333a42")+P("M150 118V78q10-16 20 0v40","#7a7a70")+TXTS(160,72,"!","#b3362b",30),
snow:()=>Array.from({length:45},(_,i)=>C((i*53)%320,(i*31)%125+5,i%3+1,"#fff")).join("")+R(0,116,320,34,"#eef2f4"),
robot:()=>R(130,55,60,48,"#b9c4dd",12)+R(140,68,40,14,"#120b33",6)+C(150,75,4,"#ff58c8")+C(170,75,4,"#ff58c8")+R(138,104,44,28,"#8c99bb",8)+P("M160 55V40","none","#b9c4dd",4)+C(160,37,5,"#ffe36b"),
dome:()=>P("M80 118a80 76 0 0 1 160 0Z","#7ff3ff33","#7ff3ff",3)+P("M160 42v76M105 66q55 24 110 0","none","#7ff3ff",1.5)+P("M196 58l-10 12 12 4-8 14","none","#ff58c8",4),
cars:()=>[[90,40,"#38e8ff"],[140,64,"#ff58c8"],[185,44,"#ffe36b"],[170,90,"#8ef08a"],[115,86,"#ff9a4a"]].map(([a,b,f])=>EL(a,b,24,8,f)+EL(a,b-5,11,7,"#dff")+EL(a,b+12,14,2,"#fff4")).join(""),
holo:()=>P("M110 118l20-70h60l20 70Z","#38e8ff33")+R(128,45,64,42,"#38e8ff55",6)+P("M138 58h44M138 68h30M138 78h38","none","#dff",3)+EL(160,118,55,6,"#38e8ff"),
asteroid:()=>P("M250 8L150 62","none","#ffb347",16)+P("M252 14L170 66","none","#ff6b2c",7)+C(148,68,24,"#8b7d78")+C(140,62,6,"#6d615d")+C(156,76,4,"#6d615d")};
return sky()+(A[kind]||A.tent)()+man(48,104,"#b5523b",mood||"sad")+man(276,104,"#2f8f6b",mood||"sad")}
