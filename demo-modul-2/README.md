# 🎬 The Vibe Grid - FlipPlay
> **Modul 2: JavaScript Fundamentals & DOM Manipulation**  
> Laboratorium Informatika - Universitas Muhammadiyah Malang

---

## 📌 Deskripsi Proyek
**The Vibe Grid** adalah antarmuka penemuan media interaktif untuk **FlipPlay** yang menampilkan daftar anime/media dalam bentuk responsive card grid. Proyek ini mengintegrasikan konsumsi data dari **Public REST API** (Jikan Anime API `https://api.jikan.moe/v4/anime`) secara asynchronous menggunakan **Fetch API**, dilengkapi dengan **Unified Search (Real-time)** dan kurasi suasana hati berbasis **Aura-Based Discovery**.

---

## 🚀 Fitur Utama & Kesesuaian Rubrik Penilaian

| Aspek Penilaian (Rubrik Demo) | Bobot | Implementasi dalam Kode |
| :--- | :---: | :--- |
| **1. Event Handling (min. 2 jenis)** | **15%** | • **`input`**: Unified search memfilter card secara real-time saat user mengetik.<br>• **`click`**: Tombol Aura filter, reset button, clear search, retry button, toggle source, dan modal view.<br>• **`submit`**: Form pencarian dicegah reload default-nya (`e.preventDefault()`).<br>• **`change`**: Dropdown sort pengurutan skor / judul / episode.<br>• **`keydown`**: Aksesibilitas keyboard (Escape & Enter). |
| **2. Fetch API & Rendering Data** | **20%** | • Mengambil data dari endpoint publik Jikan API menggunakan sintaks modern `async/await`.<br>• Validasi status HTTP dengan `if (!response.ok) throw new Error(...)` (sesuai Subbab 9.3).<br>• Rendering data secara dinamis ke dalam format **Grid Card** (`.vibe-card`) dengan cover image, badges, sinopsis, skor, dan tag genre. |
| **3. Loading State & Error Message** | **15%** | • **Loading State**: Animasi spinner dinamis dan 4 placeholder *shimmer skeleton card* saat request API berjalan.<br>• **Error State**: Tampilan pesan error interaktif jika API gagal/timeout dengan tombol **Coba Lagi** dan **Gunakan Data Cadangan FlipPlay**. |
| **4. Search Real-time & Aura Filter** | **15%** | • **Unified Search**: Memfilter judul anime (Indonesia, Inggris, Romaji, Genre) seketika saat user mengetik.<br>• **Aura-Based Discovery**: Tombol kurasi mood (*High Energy*, *Melancholy*, *Binge Mode*, *Chill Vibe*) menyaring data ke dalam subset suasana hati.<br>• Kedua filter dapat bekerja secara bersamaan (kombinasi). |
| **5. Template Literal & Array Methods** | **10%** | • **Template Literal**: Backtick (`` `${...}` ``) digunakan untuk merender card HTML, modal detail, dan pills.<br>• **Array Methods**: Menggunakan 5 metode array sekaligus:<br>&nbsp;&nbsp;1. `filter()`: Menyaring data berdasarkan query & aura.<br>&nbsp;&nbsp;2. `map()`: Mengubah array objek menjadi baris elemen HTML.<br>&nbsp;&nbsp;3. `forEach()`: Menghubungkan event listener ke setiap tombol & kartu.<br>&nbsp;&nbsp;4. `find()`: Mengambil objek anime spesifik berdasarkan ID untuk modal.<br>&nbsp;&nbsp;5. `reduce()`: Menghitung rata-rata skor anime di bilah statistik. |
| **6. Kesesuaian Studi Kasus** | **5%** | • Tema brand **FlipPlay - The Vibe Grid** dengan desain modern dark entertainment streaming (Glassmorphism, CSS Grid, responsif mobile/desktop). |

---

## 📁 Struktur Berkas Proyek

```text
flipplay-vibe-grid/
├── index.html        # Struktur semantik HTML5, search bar, aura buttons, modal, & state containers
├── style.css         # Desain responsif, dark theme, styling aura pills, & shimmer skeleton
├── script.js         # Logika JavaScript (ES6+, Fetch API, Event Handling, DOM Manipulation)
├── fallback-data.js  # Dataset cadangan offline berstandar Jikan API (keandalan saat API dibatasi)
└── README.md         # Dokumentasi lengkap pengerjaan demo & pemetaan rubrik
```

---

## 💻 Cara Menjalankan

1. **Buka langsung file di browser:**
   - Cukup buka file `index.html` dengan klik dua kali atau *drag and drop* ke Google Chrome / Edge / Firefox.
   - Atau gunakan ekstensi **Live Server** di VS Code.
2. **Atau jalankan server lokal via Terminal / PowerShell:**
   ```powershell
   npx serve .
   # atau
   python -m http.server 8000
   ```
   Lalu buka URL `http://localhost:8000` pada browser.

---

## 🔍 Detail Implementasi Fitur Khusus

### 1. Aura-Based Discovery
Setiap anime diklasifikasikan ke dalam kategori energi / suasana hati:
- ⚡ **High Energy**: Anime bergenre *Action*, *Adventure*, *Sports*, atau aksi bertempo cepat.
- 🌧️ **Melancholy**: Anime bernuansa emosional dan drama mendalam (*Drama*, *Romance*, *Psychological*).
- 🍿 **Binge Mode**: Serial TV berating tinggi (skor $\ge$ 8.0) dengan episode panjang yang adiktif ditonton maraton.
- ☕ **Chill Vibe**: Nuansa santai (*Slice of Life*, *Comedy*, *Music*).

### 2. Pencegahan XSS (Keamanan DOM)
Sesuai **Catatan Penting Halaman 30 Modul 2**, fungsi `escapeHtml()` diterapkan sebelum menyisipkan string ke `innerHTML` untuk mencegah eksploitasi *Cross-Site Scripting* (XSS).
