# CETAK BIRU — WEBSITE BELAJAR C++

> **Dokumen desain & rencana pengembangan**
> Proyek milik: Fahmi
> Tanggal: 31 Desember 2026
> Status data: 100% siap (materi 3 level, bank soal terverifikasi, sistem gamifikasi, glossary, cheatsheet)

---

## 1. RINGKASAN & VISI

**Apa ini:** Website belajar C++ berbahasa Indonesia yang lengkap — teori, praktik, latihan dengan penilaian otomatis, studi kasus, sistem goals, dan plan belajar bertingkat (4 level).

**Bedanya dengan website belajar lain:**
- Konten berbahasa Indonesia dengan struktur 30 modul yang jelas (bukan campuran ad-hoc)
- **Semua kode contoh sudah terverifikasi kompilasi** (bukan pseudo-code)
- **25 soal koding dengan test case yang sudah diuji nyata** — penilaian otomatis bisa langsung dibangun
- Sistem gamifikasi (XP, badge, streak, tier) yang terdefinisi lengkap di data

**Prinsip desain:**
1. Data terpisah dari tampilan — semua konten adalah file JSON/MD, UI membacanya (mudah di-update tanpa sentuh kode)
2. MVP dulu, sempurna kemudian — rilis level 1–2 terlebih dahulu
3. Belajar dengan bukti — setiap fitur "selesai" harus terlihat di UI (progress, checklist)

---

## 2. INVENTARIS DATA SIAP PAKAI (ASET)

| File | Isi | Dipakai di |
|---|---|---|
| `modul-belajar-cpp-dasar-lengkap.md` | Modul 0–13 (Level Dasar), 86 kode terverifikasi | Halaman materi Level 1–2 |
| `modul-belajar-cpp-lvl3-oop-stl.md` | Modul 14–22 (OOP & STL) | Halaman materi Level 3 |
| `modul-belajar-cpp-lvl4-dsa.md` | Modul 23–30 (DSA + project akhir) | Halaman materi Level 4 |
| `bank-soal-cpp.json` | 44 soal: output, spot-bug, pilihan, 25 koding + test case | Sistem latihan & quiz |
| `goals-sistem.json` | 4 level, kriteria kelulusan, 12 badge, aturan XP & tier | Sistem goals & gamifikasi |
| `glossary.json` | 71 istilah terklasifikasi per level | Halaman glossary + tooltip istilah |
| `cheatsheet-cpp.md` | Referensi sintaks + tabel Big-O + debug cepat | Halaman cheat sheet |
| `referensi-playlist-kelas-terbuka-cpp.md` | Peta 88 video sumber | Referensi internal (tidak dipublikasikan) |

**Langkah teknis pertama saat mulai bangun:** pecah 3 file materi MD menjadi `modul-XX.json` (satu file per modul: judul, tujuan, seksi, kode, latihan) agar mudah dirender per-halaman. Struktur modul sudah konsisten: teori → kode → kesalahan umum → studi kasus.

---

## 3. ARSITEKTUR SISTEM

### 3.1 Arsitektur MVP (direkomendasikan)

```
┌─────────────┐      ┌──────────────────┐      ┌─────────────┐
│  Browser     │ ←→   │  Static Site      │ ←→   │  File JSON   │
│  (HTML/CSS/  │      │  (React/Vue/      │      │  (materi,    │
│   JS)        │      │   Svelte + build) │      │  soal, goals)│
└──────┬──────┘      └────────┬─────────┘      └─────────────┘
       │ localStorage          │ fetch()
       ▼                       ▼
┌─────────────┐      ┌──────────────────┐
│  Progress    │      │  API kecil        │ ←→ g++ sandbox     ← FASE 2
│  User        │      │  (penilai koding) │    (docker/isolate)
│  (localStorage│     │  [opsional MVP+2] │
└─────────────┘      └──────────────────┘
```

**Keputusan penting per fase:**

| Aspek | MVP (fase 1) | Fase 2 | Fase 3 |
|---|---|---|---|
| Hosting | Static hosting (Netlify/Vercel/GitHub Pages) | + backend kecil (Node/Go) | skala penuh |
| Materi | render dari MD/JSON | tetap | CMS ringan |
| Penilaian koding | **jalankan di server API sandbox** (Judge0 self-host / docker g++) | — | antrian + batas resource |
| Progress user | localStorage (tanpa login) | + akun (login sederhana) | sinkronisasi cloud |
| Leaderboard | ❌ | ✅ | ✅ |

> ⚠️ **Keamanan wajib**: penilai koding menjalankan kode asing → harus di sandbox terisolasi (docker dengan CPU/memori/waktu terbatas, tanpa jaringan). Jangan pernah jalankan di server langsung.

### 3.2 Skema Data (apa yang disimpan sistem)

**Data konten (file statis):** materi modul per file, bank-soal JSON, goals JSON, glossary JSON, cheatsheet MD — sudah ada semua.

**Data user (localStorage → nanti tabel DB):**

```json
{
  "userId": "lokal-abc123",
  "modulSelesai": [0, 1, 2],
  "soalSelesai": [
    {"id": "D02", "percobaan": 2, "lulusPertama": false, "waktu": "2026-12-31"}
  ],
  "xp": 340,
  "streak": {"hariBeruntun": 5, "terakhir": "2026-12-31"},
  "badge": ["hello-world", "soal-10"],
  "kriteriaLevel": {"1": ["membaca-modul-0-4", "quiz-80"], "2": []},
  "project": {"CRUD": "diserahkan", "inventaris": null}
}
```

---

## 4. SITEMAP & DESAIN HALAMAN

```
Beranda
├── 🗺️ Peta Belajar (4 level, status progress, kriteria kelulusan)
├── 📖 Modul (0–30, diorganisasi per level)
│     └── Halaman Modul: teori, kode, catatan, tombol "tandai selesai", link latihan terkait
├── 🧩 Latihan (bank soal)
│     ├── Quiz Output / Spot-the-Bug / Pilihan (langsung dinilai di client)
│     └── Soal Koding (editor kode → kirim ke sandbox → hasil vs test case)
├── 🛠️ Playground (kode C++ bebas di browser — reuse infra sandbox)
├── 🎯 Goals (checklist kriteria per level, XP, tier, badge, streak)
├── 📚 Glossary (71 istilah, filter per level)
├── 📋 Cheat Sheet (halaman referensi)
└── 👤 Profil (riwayat, badge, statistik, leaderboard [fase 2])
```

**Rincian komponen kunci:**

**A. Peta Belajar** — jantung goals. Render dari `goals-sistem.json`: 4 level sebagai "peta jalur" (visual peta level game). Tiap level menampilkan checklist kriteria kelulusan dengan status ✓/belum, XP tersimpan vs syarat, estimasi jam.

**B. Halaman Modul** — render materi per modul. Elemen: daftar isi seksi, blok kode dengan tombol "Coba di Playground", kotak ⚠️ kesalahan umum, studi kasus terpisah dengan badge khusus, tombol tandai selesai (+5 XP).

**C. Penilai Soal Koding** — alur: user menulis kode di editor (CodeMirror/Monaco) → kirim `starterCode + kodeUser` → sandbox compile & jalankan per test case → tampilkan tabel test (✓/✗ dengan input/expected/actual) → XP masuk (×1.5 bila lulus pertama — sesuai `xpRules`). **Field `solusi` tidak pernah dikirim ke client.**

**D. Sistem Streak & Badge** — logika streak: hari berbeda + aktivitas (baca modul/soal apa pun) → streak+1; bolong → reset. Badge dicek dari event (soal ke-10, streak-7, level lulus...) sesuai tabel `badges`.

---

## 5. SISTEM GAMIFIKASI (LOGIKA IMPLEMENTASI)

Semua aturan sudah terdefinisi di `goals-sistem.json` — di sini petanya ke implementasi:

| Event user | Sumber data | Aksi sistem |
|---|---|---|
| Tandai modul selesai | `modulSelesai` | +5 XP, cek badge |
| Quiz benar | `bank-soal` tipe output/spot-bug/pilihan | +10 XP |
| Soal koding lulus | tipe koding | XP sesuai kesulitan (10/20/35), ×1.5 bila percobaan pertama |
| Studi kasus diserahkan | kriteria level | +50 XP |
| Project level diserahkan | kriteria level | +100 XP |
| Streak harian | `streak` | bonus +5/hari (maks 50/minggu) |
| Semua kriteria level ✓ | `kriteriaKelulusan` | level lulus → badge level → naik tier jika XP cukup |

**Anti-cheat sederhana (fase 2):** XP dihitung server-side untuk soal koding (client hanya mengirim kode, bukan klaim "lulus"); quiz client-side cukup untuk MVP.

---

## 6. STACK TEKNOLOGI (REKOMENDASI)

| Komponen | Rekomendasi | Alasan |
|---|---|---|
| Framework UI | **React + Vite** (atau Svelte) | komponen dinamis (progress, quiz), ekosistem besar |
| Styling | Tailwind CSS | cepat untuk UI konten + gamifikasi |
| Render materi | `marked` / `markdown-it` + syntax highlight (highlight.js) | materi sudah MD |
| Editor kode | CodeMirror 6 (ringan) atau Monaco (berat tapi mirip VS Code) | soal koding & playground |
| Penilai koding | **Judge0 (self-host)** atau docker + `g++` dengan batas waktu/memori | sandbox aman |
| Penyimpanan user | localStorage → IndexedDB → nanti SQLite/PostgreSQL via API | evolusi bertahap |
| Hosting | Netlify/Vercel (static gratis) + VPS kecil untuk sandbox (fase 2) | biaya MVP ≈ 0 |

> Alternatif tanpa React kalau ingin lebih sederhana: **Astro** (static-first, bagus untuk konten) — tapi quiz interaktif lebih gampang di React/Svelte.

---

## 7. RENCANA PENGEMBANGAN BERTAHAP

### Fase 1 — MVP (target: bisa dipakai belajar)
- [ ] Setup proyek (React+Vite+Tailwind), struktur folder, fetch JSON
- [ ] Halaman: Beranda, Peta Belajar, daftar modul, halaman modul (render MD), Glossary, Cheat Sheet
- [ ] Pecah materi MD → per-modul (script konversi kecil)
- [ ] Sistem tandai-selesai + progress di localStorage + XP dasar
- [ ] Quiz output / spot-bug / pilihan (12 + 6 + 2 = 20 soal — sudah bisa dinilai client)
- **Estimasi: 3–4 minggu kerja penuh** → rilis dengan Level 1–2 lengkap

### Fase 2 — Penilaian Koding + Gamifikasi Penuh
- [ ] Sandbox penilai (Judge0/docker) + editor kode + halaman Latihan Koding (25 soal)
- [ ] Playground bebas
- [ ] Gamifikasi penuh: streak, badge, tier, checklist kriteria level otomatis
- [ ] Halaman Goals lengkap sesuai `goals-sistem.json`
- **Estimasi: 4–6 minggu**

### Fase 3 — Sosial & Akun
- [ ] Login sederhana + sinkronisasi progress
- [ ] Leaderboard, halaman profil
- [ ] (Opsional) kontribusi soal komunitas, forum Q&A
- **Estimasi: 4 minggu**

### Fase 4 — Pertumbuhan Konten
- [ ] Perluas bank soal (target 100+; pipeline: tambah soal di `build_bank_soal.py` → verifikasi otomatis jalan)
- [ ] Tambah materi Modern C++ (concurrency, move semantics) sebagai Level 5
- [ ] Statistik belajar (grafik XP per hari, heatmap aktivitas)

---

## 8. RISIKO & MITIGASI

| Risiko | Mitigasi |
|---|---|
| Sandbox koding dieksploitasi (kode berbahaya) | docker terisolasi, batas CPU/memori/waktu (3–5 detik), tanpa jaringan, antrian eksekusi |
| Biaya server sandbox | MVP mulai tanpa sandbox (quiz saja), sandbox hanya di fase 2; batas eksekusi/hari/user |
| Konten MD sulit dirawat | konversi ke JSON terstruktur sejak fase 1; materi dipisah per modul |
| Motivasi pengguna turun | streak + badge + checklist kriteria terlihat di Peta Belajar (inti gamifikasi) |
| Hak cipta konten | materi sudah ditulis ulang dengan gaya sendiri, bukan salinan; sumber dicantumkan sebagai referensi |

---

## 9. CHECKLIST SEBELUM CODING PERTAMA

- [ ] Tentukan nama domain & nama produk website
- [ ] Pilih stack final (React+Vite vs Astro — satu keputusan saja)
- [ ] Jalankan script pecah-materi (MD → per-modul JSON)
- [ ] Siapkan desain visual dasar: warna, logo, font (bisa mulai dari template Tailwind)
- [ ] Definisikan struktur folder proyek:
```
src/
├── data/        → file JSON (materi, soal, goals, glossary)
├── components/  → UI (PetaBelajar, KartuModul, Quiz, EditorKode, ...)
├── pages/       → Beranda, Modul, Latihan, Goals, Glossary, ...
├── lib/         → logika XP, streak, progress (localStorage)
└── api/         → klien sandbox (fase 2)
```

---

## 10. DENGAN INI, APA YANG SUDAH & BELUM ADA

**✅ Sudah ada (siap pasang):** seluruh konten (30 modul terverifikasi), 44 soal dengan penilaian, sistem goals/badge/XP terdefinisi, glossary, cheatsheet, dan dokumen cetak biru ini.

**⬜ Belum ada (pekerjaan development):** kode website itu sendiri (UI, penilai sandbox, sistem progress) — sesuai rencana fase di atas.

> **Langkah berikutnya yang disarankan:** mulai Fase 1 MVP — dan kalau mau, bagian pertama yang bisa langsung digarap adalah *Peta Belajar + Halaman Modul*, karena datanya sudah 100% lengkap.
