# Cara menyalakan mode online

Butuh sekitar 15 menit. Kalau layanan di bawah mensyaratkan umur tertentu, minta orang tua yang membuat akunnya.

## 1. Server (Supabase)
1. Buka supabase.com, buat akun, lalu **New project**.
2. Buka **SQL Editor**, tempel SELURUH isi `supabase.sql`, tekan **Run** (cukup sekali).
3. Buka pengaturan **Authentication**, cari penyedia **Email**, lalu MATIKAN **Confirm email** dan simpan.
   (Game memakai username, bukan email asli, jadi email konfirmasi tidak bisa dikirim.)
4. Buka **Settings > API Keys** (atau tombol **Connect**). Salin **Project URL** dan **publishable key**.

## 2. Isi config.js
    window.ONLINE_CONFIG = { url: "https://xxxx.supabase.co", key: "sb_publishable_..." };
JANGAN pernah memakai secret key / service_role di sini.

## 3. Hosting
Cara paling gampang: buka app.netlify.com/drop, lalu seret folder game ini (semua file) ke sana.
Netlify memberi link yang bisa kamu bagikan ke teman.

## 4. Tes
Buka link di dua perangkat, daftar dua akun, saling tambah teman, lalu coba chat dan coop.

## Mengurus pemain (kamu adminnya)
Jalankan di SQL Editor.

Lihat laporan:
    select uname(target) as dilaporkan, uname(reporter) as pelapor, reason, created_at from reports order by created_at desc;

Buka banned atau hukuman:
    update profiles set banned=false, suspended_until=null, strikes=0 where username='nama';
    delete from reports where target=(select id from profiles where username='nama');

## Batasan yang perlu kamu tahu
- Ban berlaku pada akun. Orang yang dibanned masih bisa membuat akun baru.
- 10 akun palsu bisa dipakai untuk melaporkan orang tidak bersalah, jadi cek laporannya sesekali.
- Lupa kata sandi belum bisa direset sendiri.
- Coop selalu 7 hari di Masa Kini. Krisis pada hari 3 dan 6.

## Struktur folder (v2.1)
- `index.html` = menu, lalu `normal/`, `riot-control/`, `time-machine/`, `friends/`, `update-log/`
- `assets/` = kode dan tampilan. Ubah di sini.
- `config.js` = isi punyamu, ada di folder paling luar. Paket update tidak menyertakannya, jadi salin punyamu ke folder baru sebelum upload.
- `build.py` hanya perlu dijalankan kalau kamu mengubah `assets/head.html`.

## Update ke v3.0 (WAJIB untuk coop baru dan peringkat)
1. Supabase > SQL Editor > New query, tempel SELURUH isi `update-v3.sql`, tekan Run. Data pemain tidak hilang.
2. Upload file game yang baru (lihat cara update di atas). `config.js` tetap punyamu.
Untuk pemasangan dari nol: jalankan `supabase.sql` dulu, lalu `update-v3.sql`.
