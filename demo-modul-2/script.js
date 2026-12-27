/**
 * ============================================================================
 * FLIPPLAY: THE VIBE GRID - JAVASCRIPT LOGIC
 * Modul 2: JavaScript Fundamentals & DOM Manipulation
 * Laboratorium Informatika - Universitas Muhammadiyah Malang
 * ============================================================================
 * Fitur Utama:
 * 1. Unified Search: Pencarian real-time pada data media berdasarkan judul.
 * 2. Aura-Based Discovery: Filter media berdasarkan vibe (High Energy, Melancholy, Binge Mode, Chill Vibe).
 * 3. Fetch API: Mengambil data dari API publik secara asynchronous (async/await).
 * 4. Error Handling & Loading State: Validasi response.ok, status HTTP, dan fallback dataset.
 * 5. ES6+ Features: Destructuring, Arrow Functions, Template Literals, Spread/Rest.
 * 6. Array Methods: filter(), map(), forEach(), find(), reduce().
 * 7. Event Handling: input, click, submit, change, keydown.
 * ============================================================================
 */

// 1. STATE MANAGEMENT
// Menyimpan data utama yang diambil dari API dan state filter yang sedang aktif
let allMediaData = [];         // Data mentah dari API/fallback
let currentFilteredData = [];  // Data setelah difilter oleh Search & Aura
let activeAura = "all";        // Aura aktif ('all', 'High Energy', 'Melancholy', 'Binge Mode', 'Chill Vibe')
let currentSearchQuery = "";   // Kata kunci pencarian aktif
let currentSort = "score-desc";// Opsi pengurutan data
let currentSource = "live";    // 'live' (Jikan API) atau 'fallback' (Data lokal)

// Konstanta Endpoint API Publik (Sesuai panduan Modul 2)
const JIKAN_API_URL = "https://api.jikan.moe/v4/anime?limit=25";

// 2. DOM ELEMENTS SELECTION (Menggunakan querySelector & getElementById)
const searchInput = document.querySelector("#search-input");
const searchForm = document.querySelector("#search-form");
const clearSearchBtn = document.querySelector("#clear-search-btn");
const auraButtons = document.querySelectorAll(".btn-aura");
const sortSelect = document.querySelector("#sort-select");

const mediaGrid = document.querySelector("#media-grid");
const loadingState = document.querySelector("#loading-state");
const loadingMessage = document.querySelector("#loading-message");
const errorState = document.querySelector("#error-state");
const errorMessage = document.querySelector("#error-message");
const emptyState = document.querySelector("#empty-state");

const retryBtn = document.querySelector("#retry-btn");
const useFallbackBtn = document.querySelector("#use-fallback-btn");
const resetFiltersBtn = document.querySelector("#reset-filters-btn");
const toggleSourceBtn = document.querySelector("#toggle-source-btn");
const sourceStatusDot = document.querySelector("#source-status-dot");
const sourceLabel = document.querySelector("#source-label");

const resultsFeedback = document.querySelector("#results-feedback");
const statCount = document.querySelector("#stat-count");
const statAvgScore = document.querySelector("#stat-avg-score");
const statActiveAura = document.querySelector("#stat-active-aura");

const detailModal = document.querySelector("#detail-modal");
const modalBackdrop = document.querySelector("#modal-backdrop");
const modalCloseBtn = document.querySelector("#modal-close-btn");
const modalBody = document.querySelector("#modal-body");

/**
 * 3. HELPER: PENENTUAN AURA UNTUK SETIAP MEDIA
 * Menganalisis genres & atribut untuk mengelompokkan ke dalam kategori Aura FlipPlay
 * @param {Object} item - Objek anime dari API
 * @returns {Array<string>} Daftar aura yang cocok
 */
const determineAuras = (item) => {
  // Jika sudah memiliki property aura (dari fallback data)
  if (Array.isArray(item.aura) && item.aura.length > 0) {
    return item.aura;
  }

  const auras = [];
  const genreList = (item.genres || []).map((g) => g.name.toLowerCase());
  const synopsis = (item.synopsis || "").toLowerCase();
  const score = Number(item.score) || 0;
  const episodes = Number(item.episodes) || 0;

  // 1. High Energy: Action, Adventure, Sports, Shounen, Sci-Fi
  const highEnergyKeywords = ["action", "adventure", "sports", "sci-fi", "shounen", "super power"];
  if (highEnergyKeywords.some((keyword) => genreList.includes(keyword))) {
    auras.push("High Energy");
  }

  // 2. Melancholy: Drama, Romance, Psychological, Mystery, Suspense
  const melancholyKeywords = ["drama", "romance", "psychological", "mystery", "suspense", "supernatural"];
  if (
    melancholyKeywords.some((keyword) => genreList.includes(keyword)) ||
    synopsis.includes("loss") ||
    synopsis.includes("tragic") ||
    synopsis.includes("death")
  ) {
    auras.push("Melancholy");
  }

  // 3. Binge Mode: Serial TV berbobot dengan episode panjang atau rating tinggi
  if (item.type === "TV" && (episodes >= 12 || episodes === 0) && score >= 8.2) {
    auras.push("Binge Mode");
  }

  // 4. Chill Vibe: Slice of life, Comedy, Music, Fantasy santai
  const chillKeywords = ["slice of life", "comedy", "music", "fantasy"];
  if (chillKeywords.some((keyword) => genreList.includes(keyword)) && !auras.includes("High Energy")) {
    auras.push("Chill Vibe");
  }

  // Default fallback jika tidak ada yang cocok
  if (auras.length === 0) {
    auras.push("Chill Vibe");
  }

  return auras;
};

/**
 * 4. HELPER: NORMALISASI DATA MEDIA
 * Menggunakan Destructuring untuk merapikan objek dari berbagai sumber API
 * @param {Object} rawItem - Objek mentah dari Jikan API / Fallback
 * @returns {Object} Objek yang terstandarisasi
 */
const normalizeMediaItem = (rawItem) => {
  const {
    mal_id,
    title,
    title_english,
    title_japanese,
    images,
    type,
    episodes,
    status,
    score,
    synopsis,
    genres = [],
    year
  } = rawItem;

  // Destructuring nested image URL
  const imageUrl =
    images?.webp?.large_image_url ||
    images?.jpg?.large_image_url ||
    images?.webp?.image_url ||
    images?.jpg?.image_url ||
    "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80";

  const auras = determineAuras(rawItem);

  return {
    id: mal_id || Math.floor(Math.random() * 100000),
    title: title || "Untitled Media",
    titleEnglish: title_english || title || "Untitled",
    titleJapanese: title_japanese || "",
    imageUrl,
    type: type || "TV",
    episodes: episodes ? `${episodes} Eps` : "Ongoing",
    rawEpisodes: Number(episodes) || 0,
    status: status || "Unknown",
    score: score ? Number(score).toFixed(2) : "N/A",
    rawScore: Number(score) || 0,
    year: year || "N/A",
    synopsis: synopsis || "Sinopsis tidak tersedia untuk judul ini.",
    genres: genres.map((g) => g.name || g),
    auras
  };
};

/**
 * 5. FETCH API FUNCTION (Sesuai Subbab 9.1 & 9.3 Modul 2)
 * Mengambil data media dari API menggunakan Async/Await & penanganan error response.ok
 */
const fetchMediaData = async (forceSource = null) => {
  // Jika dipaksa menggunakan fallback secara manual
  if (forceSource === "fallback") {
    loadFallbackData("Memuat data cadangan FlipPlay secara manual...");
    return;
  }

  // Tampilkan loading state dan sembunyikan container lain
  showState("loading");
  loadingMessage.textContent = "Mengambil data media dari Jikan API (https://api.jikan.moe/v4/anime)...";

  // AbortController untuk timeout jika jaringan terblokir atau sangat lambat
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 7000); // 7 detik timeout

  try {
    const response = await fetch(JIKAN_API_URL, {
      signal: controller.signal,
      headers: {
        Accept: "application/json"
      }
    });

    clearTimeout(timeoutId);

    // Cek response.ok secara manual (Sesuai instruksi Gambar 9.7 Modul 2)
    if (!response.ok) {
      throw new Error(`Gagal mengambil data dari server (Status HTTP: ${response.status} - ${response.statusText})`);
    }

    const result = await response.json();

    if (!result.data || !Array.isArray(result.data)) {
      throw new Error("Format respons API tidak valid atau tidak memiliki array data.");
    }

    // Normalisasi data hasil fetch dengan Array Method map()
    allMediaData = result.data.map(normalizeMediaItem);

    // Update status sumber data
    currentSource = "live";
    updateSourceIndicator("live", "Source: Live Jikan API");

    // Terapkan filter & render ke halaman
    applyFilters();
  } catch (error) {
    clearTimeout(timeoutId);
    console.error("Fetch API Error:", error);

    // Cek jenis error (Abort / Timeout / Network / HTTP)
    let userMsg = error.message;
    if (error.name === "AbortError") {
      userMsg = "Koneksi ke Jikan API timeout (melebihi 7 detik). Jaringan Anda mungkin memblokir atau membatasi jikan.moe.";
    }

    // Tampilkan Error State sesuai rubrik penilaian (Subbab 9.3)
    showErrorState(userMsg);
  }
};

/**
 * Memuat fallback dataset (data lokal) jika API publik terkendala
 */
const loadFallbackData = (notice = "") => {
  showState("loading");
  loadingMessage.textContent = notice || "Memuat dataset cadangan FlipPlay...";

  setTimeout(() => {
    try {
      if (typeof fallbackAnimeData !== "undefined" && Array.isArray(fallbackAnimeData)) {
        allMediaData = fallbackAnimeData.map(normalizeMediaItem);
        currentSource = "fallback";
        updateSourceIndicator("offline", "Source: Fallback Dataset");
        applyFilters();
      } else {
        throw new Error("File fallback-data.js tidak ditemukan.");
      }
    } catch (err) {
      showErrorState(err.message);
    }
  }, 300);
};

/**
 * 6. FILTERING LOGIC: UNIFIED SEARCH & AURA-BASED DISCOVERY
 * Menggabungkan input pencarian real-time dan tombol aura yang aktif
 * Menggunakan Array Method: filter(), map(), reduce()
 */
const applyFilters = () => {
  if (!allMediaData || allMediaData.length === 0) {
    showState("empty");
    updateStatsBar([]);
    return;
  }

  const query = currentSearchQuery.trim().toLowerCase();

  // Penggunaan ARRAY METHOD: filter()
  currentFilteredData = allMediaData.filter((item) => {
    // 1. Unified Search: Cek judul (English, Utama, Japanese)
    const matchesSearch =
      query === "" ||
      item.title.toLowerCase().includes(query) ||
      item.titleEnglish.toLowerCase().includes(query) ||
      item.titleJapanese.toLowerCase().includes(query) ||
      item.genres.some((g) => g.toLowerCase().includes(query));

    // 2. Aura-Based Discovery: Cek kecocokan aura
    const matchesAura = activeAura === "all" || item.auras.includes(activeAura);

    return matchesSearch && matchesAura;
  });

  // Terapkan Pengurutan (Sorting)
  sortFilteredData();

  // Render hasil ke DOM
  renderMediaCards(currentFilteredData);

  // Perbarui indikator statistik dengan Array Method reduce()
  updateStatsBar(currentFilteredData);
};

/**
 * Pengurutan data (Score, Title, Episode)
 */
const sortFilteredData = () => {
  currentFilteredData.sort((a, b) => {
    if (currentSort === "score-desc") return b.rawScore - a.rawScore;
    if (currentSort === "score-asc") return a.rawScore - b.rawScore;
    if (currentSort === "title-asc") return a.title.localeCompare(b.title);
    if (currentSort === "episodes-desc") return b.rawEpisodes - a.rawEpisodes;
    return 0;
  });
};

/**
 * 7. RENDERING DENGAN TEMPLATE LITERAL (Sesuai Subbab 3.2 Modul 2)
 * Menyusun komponen HTML Card secara dinamis menggunakan backtick dan ${}
 * @param {Array<Object>} mediaList - Daftar anime yang akan dirender
 */
const renderMediaCards = (mediaList) => {
  if (mediaList.length === 0) {
    showState("empty");
    resultsFeedback.innerHTML = `Tidak ditemukan anime untuk pencarian: <strong>"${escapeHtml(currentSearchQuery)}"</strong>`;
    return;
  }

  showState("grid");

  // Render array of object menggunakan ARRAY METHOD: map() dan join()
  const cardsHtml = mediaList
    .map((item) => {
      // Pemetaan aura pills dengan template literal
      const auraPillsHtml = item.auras
        .map((aura) => {
          let auraClass = "chill";
          if (aura === "High Energy") auraClass = "energy";
          if (aura === "Melancholy") auraClass = "melancholy";
          if (aura === "Binge Mode") auraClass = "binge";
          return `<span class="aura-pill ${auraClass}">${escapeHtml(aura)}</span>`;
        })
        .join("");

      // Pemetaan genre tags
      const genresHtml = item.genres
        .slice(0, 3)
        .map((genre) => `<span class="genre-tag">${escapeHtml(genre)}</span>`)
        .join("");

      return `
        <article class="vibe-card" data-id="${item.id}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHtml(item.title)}">
          <div class="card-poster-wrap">
            <img 
              src="${escapeHtml(item.imageUrl)}" 
              alt="${escapeHtml(item.title)}" 
              class="card-poster" 
              loading="lazy"
              onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80';"
            />
            <div class="card-score-badge">★ ${item.score}</div>
            <div class="card-type-badge">${escapeHtml(item.type)} • ${escapeHtml(item.episodes)}</div>
          </div>

          <div class="card-body">
            <div class="card-aura-tag-list">
              ${auraPillsHtml}
            </div>
            
            <h3 class="card-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</h3>
            <p class="card-title-alt">${escapeHtml(item.titleEnglish)}</p>
            
            <p class="card-synopsis">${escapeHtml(item.synopsis)}</p>

            <div class="card-genres">
              ${genresHtml}
            </div>

            <div class="card-footer">
              <span class="card-meta-info">${escapeHtml(item.status)}</span>
              <button type="button" class="btn-card-detail" data-id="${item.id}">Detail ➔</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // DOM MANIPULATION: Memasukkan HTML ke dalam container
  mediaGrid.innerHTML = cardsHtml;

  // Update teks feedback hasil
  resultsFeedback.innerHTML = `Menampilkan <strong>${mediaList.length}</strong> dari <strong>${allMediaData.length}</strong> media.`;

  // Attach event listener pada setiap card menggunakan ARRAY METHOD: forEach()
  attachCardEvents();
};

/**
 * 8. STATS BAR DENGAN ARRAY METHOD REDUCE (Sesuai Subbab 4.2 Modul 2)
 * Menghitung metrik (rata-rata skor, total data, aura aktif) secara dinamis
 */
const updateStatsBar = (mediaList) => {
  const count = mediaList.length;
  statCount.textContent = `${count} Media`;

  if (count > 0) {
    // Penggunaan ARRAY METHOD: reduce() untuk menghitung rata-rata skor
    const totalScore = mediaList.reduce((acc, curr) => acc + (curr.rawScore || 0), 0);
    const avgScore = (totalScore / count).toFixed(2);
    statAvgScore.textContent = `${avgScore} ★`;
  } else {
    statAvgScore.textContent = "0.0 ★";
  }

  // Menampilkan Aura aktif
  statActiveAura.textContent = activeAura === "all" ? "Semua Vibe" : activeAura;
};

/**
 * 9. MODAL DETAIL POPUP
 * Menggunakan ARRAY METHOD: find() untuk mengambil media yang diklik
 */
const openDetailModal = (id) => {
  // Penggunaan ARRAY METHOD: find()
  const selectedMedia = allMediaData.find((item) => item.id === Number(id));

  if (!selectedMedia) return;

  const genresBadges = selectedMedia.genres
    .map((g) => `<span class="modal-pill">${escapeHtml(g)}</span>`)
    .join(" ");

  const auraBadges = selectedMedia.auras
    .map((a) => `<span class="aura-pill energy">${escapeHtml(a)}</span>`)
    .join(" ");

  // Menggunakan template literal untuk merender isi modal
  modalBody.innerHTML = `
    <div class="modal-layout">
      <img src="${escapeHtml(selectedMedia.imageUrl)}" alt="${escapeHtml(selectedMedia.title)}" class="modal-poster" />
      <div class="modal-info">
        <div class="modal-header-meta">
          <h2 class="modal-title">${escapeHtml(selectedMedia.title)}</h2>
          <p class="modal-sub">${escapeHtml(selectedMedia.titleEnglish)} ${selectedMedia.titleJapanese ? `(${escapeHtml(selectedMedia.titleJapanese)})` : ""}</p>
          <div class="modal-badges-row">
            <span class="modal-score">★ ${selectedMedia.score}</span>
            <span class="modal-pill">${escapeHtml(selectedMedia.type)}</span>
            <span class="modal-pill">${escapeHtml(selectedMedia.episodes)}</span>
            <span class="modal-pill">${escapeHtml(selectedMedia.status)}</span>
            <span class="modal-pill">Tahun ${escapeHtml(String(selectedMedia.year))}</span>
          </div>
          <div>${auraBadges}</div>
        </div>

        <h4 class="modal-section-title">Genre</h4>
        <div>${genresBadges}</div>

        <h4 class="modal-section-title">Sinopsis Lengkap</h4>
        <div class="modal-synopsis-full">
          ${escapeHtml(selectedMedia.synopsis)}
        </div>
      </div>
    </div>
  `;

  detailModal.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Mencegah scrolling latar belakang
};

const closeDetailModal = () => {
  detailModal.classList.add("hidden");
  document.body.style.overflow = "auto";
};

/**
 * Helper Switch State Tampilan (Loading, Error, Empty, Grid)
 */
const showState = (stateName) => {
  loadingState.classList.add("hidden");
  errorState.classList.add("hidden");
  emptyState.classList.add("hidden");
  mediaGrid.classList.add("hidden");

  if (stateName === "loading") loadingState.classList.remove("hidden");
  if (stateName === "error") errorState.classList.remove("hidden");
  if (stateName === "empty") emptyState.classList.remove("hidden");
  if (stateName === "grid") mediaGrid.classList.remove("hidden");
};

const showErrorState = (msg) => {
  showState("error");
  errorMessage.textContent = msg;
  updateSourceIndicator("error", "Source: Gagal Terhubung");
  resultsFeedback.innerHTML = `<span style="color: #f87171;">Pengambilan data API gagal. Silakan coba lagi atau gunakan data cadangan.</span>`;
};

const updateSourceIndicator = (status, labelText) => {
  sourceStatusDot.className = `status-dot ${status}`;
  sourceLabel.textContent = labelText;
};

/**
 * Helper Sanitasi HTML sederhana untuk mencegah XSS (Catatan Penting Halaman 30 Modul 2)
 */
const escapeHtml = (str) => {
  if (typeof str !== "string") return str;
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

/**
 * 10. EVENT HANDLING SECTION (Sesuai Bab 6 Modul 2)
 * Mengimplementasikan minimal dua jenis event: input, click, submit, change
 */
const attachCardEvents = () => {
  const cards = document.querySelectorAll(".vibe-card");
  // ARRAY METHOD: forEach()
  cards.forEach((card) => {
    // Event: click pada kartu untuk membuka detail modal
    card.addEventListener("click", () => {
      const id = card.getAttribute("data-id");
      openDetailModal(id);
    });

    // Aksesibilitas keyboard (Enter)
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const id = card.getAttribute("data-id");
        openDetailModal(id);
      }
    });
  });
};

const initializeEventListeners = () => {
  // [EVENT 1]: INPUT EVENT (Unified Search Real-time)
  searchInput.addEventListener("input", (e) => {
    currentSearchQuery = e.target.value;
    
    // Toggle tombol clear (silang)
    if (currentSearchQuery.length > 0) {
      clearSearchBtn.classList.remove("hidden");
    } else {
      clearSearchBtn.classList.add("hidden");
    }

    // Filter langsung dieksekusi real-time saat user mengetik
    applyFilters();
  });

  // [EVENT 2]: SUBMIT EVENT (Mencegah reload dan memicu filter)
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyFilters();
  });

  // [EVENT 3]: CLICK EVENT pada tombol Hapus Pencarian
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearchQuery = "";
    clearSearchBtn.classList.add("hidden");
    searchInput.focus();
    applyFilters();
  });

  // [EVENT 4]: CLICK EVENT pada tombol Aura-Based Discovery
  auraButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Hapus status active dari semua tombol
      auraButtons.forEach((b) => b.classList.remove("active"));
      
      // Tambahkan class active ke tombol yang diklik (DOM classList manipulation)
      btn.classList.add("active");
      
      // Ambil nilai aura dari data-attribute
      activeAura = btn.getAttribute("data-aura");

      // Terapkan filter
      applyFilters();
    });
  });

  // [EVENT 5]: CHANGE EVENT pada Dropdown Sorting
  sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value;
    sortFilteredData();
    renderMediaCards(currentFilteredData);
  });

  // [EVENT 6]: CLICK EVENT pada tombol Coba Lagi (Retry Fetch)
  retryBtn.addEventListener("click", () => {
    fetchMediaData("live");
  });

  // [EVENT 7]: CLICK EVENT pada tombol Gunakan Fallback Data
  useFallbackBtn.addEventListener("click", () => {
    loadFallbackData("Memuat data cadangan FlipPlay...");
  });

  // [EVENT 8]: CLICK EVENT pada tombol Reset Filter (saat empty state)
  resetFiltersBtn.addEventListener("click", () => {
    searchInput.value = "";
    currentSearchQuery = "";
    clearSearchBtn.classList.add("hidden");
    
    activeAura = "all";
    auraButtons.forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-aura") === "all");
    });

    applyFilters();
  });

  // [EVENT 9]: CLICK EVENT pada tombol Toggle Source Data (Live API <-> Fallback)
  toggleSourceBtn.addEventListener("click", () => {
    if (currentSource === "live") {
      loadFallbackData("Beralih ke dataset lokal cadangan...");
    } else {
      fetchMediaData("live");
    }
  });

  // [EVENT 10]: CLICK EVENT pada Modal Backdrop & Close Button
  modalCloseBtn.addEventListener("click", closeDetailModal);
  modalBackdrop.addEventListener("click", closeDetailModal);

  // Keyboard shortcut: Escape untuk menutup modal
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detailModal.classList.contains("hidden")) {
      closeDetailModal();
    }
  });
};

// 11. INISIALISASI SAAT DOM SELESAI DIMUAT
document.addEventListener("DOMContentLoaded", () => {
  initializeEventListeners();
  // Jalankan Fetch API pertama kali saat halaman dibuka
  fetchMediaData("live");
});
