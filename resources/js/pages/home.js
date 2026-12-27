import api from '../services/api';

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;',
    })[char]);
}

function getType(media) {
    return String(media.type ?? '').toLowerCase();
}

function getPoster(media) {
    return media.poster_url
        ? `<img src="${escapeHtml(media.poster_url)}" alt="${escapeHtml(media.title)}" class="h-full w-full object-cover transition duration-500 group-hover:scale-110" loading="lazy">`
        : `<div class="flex h-full items-center justify-center bg-slate-800 text-sm text-slate-400">Poster belum tersedia</div>`;
}

export async function initializeHome() {
    const container = document.getElementById('media-list');
    if (!container) return;

    container.innerHTML = `
        <div class="py-20 text-center text-slate-400">
            <div class="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-purple-500 border-t-transparent"></div>
            Memuat dunia FlipPlay...
        </div>
    `;

    try {
        const response = await api.get('/media');
        const mediaList = response.data.data ?? [];

        if (!mediaList.length) {
            container.innerHTML = `
                <div class="rounded-3xl border border-slate-800 bg-slate-900 p-12 text-center">
                    <h2 class="text-2xl font-black text-white">Belum ada konten</h2>
                    <p class="mt-3 text-slate-400">Tambahkan film melalui Creator Studio.</p>
                </div>
            `;
            return;
        }

        const featured = mediaList[0];

        container.innerHTML = `
            <div class="space-y-12">

                <!-- HERO -->
                <section class="relative isolate flex min-h-[380px] items-end overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 md:min-h-[470px]">
                    ${featured.poster_url ? `
                        <img src="${escapeHtml(featured.poster_url)}"
                             alt="${escapeHtml(featured.title)}"
                             class="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-40">
                    ` : ''}
                    <div class="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/10"></div>
                    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>

                    <div class="max-w-2xl p-7 md:p-12">
                        <span class="inline-flex rounded-full bg-purple-600 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white">
                            Welcome to FlipPlay
                        </span>
                        <h1 class="mt-5 text-4xl font-black leading-tight text-white md:text-6xl">
                            Entertainment<br>
                            <span class="text-purple-400">Without Limits.</span>
                        </h1>
                        <p class="mt-4 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
                            Temukan film dan series favoritmu dalam satu tempat.
                            Jelajahi koleksi hiburan pilihan FlipPlay.
                        </p>
                        <a href="#catalog"
                           class="mt-7 inline-flex items-center rounded-xl bg-purple-600 px-6 py-3 font-bold text-white transition hover:bg-purple-500">
                            Jelajahi Koleksi <span class="ml-2">→</span>
                        </a>
                    </div>
                </section>

                <!-- INTRO -->
                <section id="catalog" class="space-y-5">
                    <div class="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <p class="text-sm font-bold uppercase tracking-[0.25em] text-purple-400">Discover</p>
                            <h2 class="mt-2 text-3xl font-black text-white md:text-4xl">Jelajahi Hiburan</h2>
                            <p class="mt-2 text-sm text-slate-400">
                                ${mediaList.length} konten tersedia di katalog FlipPlay
                            </p>
                        </div>

                        <div class="w-full md:max-w-sm">
                            <input id="media-search"
                                   type="search"
                                   placeholder="Cari judul film atau anime..."
                                   class="w-full rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20">
                        </div>
                    </div>

                    <!-- FILTER -->
                    <div class="flex flex-wrap gap-2">
                        <button data-filter="all" class="filter-btn rounded-full bg-purple-600 px-5 py-2 text-sm font-bold text-white">Semua</button>
                        <button data-filter="movie" class="filter-btn rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-bold text-slate-300 transition hover:border-purple-500">Film</button>
                        <button data-filter="series" class="filter-btn rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-bold text-slate-300 transition hover:border-purple-500">Anime & Series</button>
                    </div>

                    <!-- CATALOG -->
                    <div id="catalog-grid" class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                    </div>

                    <div id="empty-search" class="hidden rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
                        <p class="text-lg font-bold text-white">Konten tidak ditemukan</p>
                        <p class="mt-2 text-sm text-slate-400">Coba gunakan kata kunci atau kategori lain.</p>
                    </div>
                </section>

                <!-- FOOTER INFO -->
                <section class="rounded-2xl border border-slate-800 bg-gradient-to-r from-purple-950/50 to-slate-900 p-7 md:p-9">
                    <p class="text-xs font-bold uppercase tracking-widest text-purple-400">Your entertainment space</p>
                    <h2 class="mt-3 text-2xl font-black text-white">Selamat datang di FlipPlay.</h2>
                    <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                        Simpan konten favorit, temukan tontonan baru, dan nikmati pengalaman menjelajahi katalog hiburan.
                    </p>
                </section>
            </div>
        `;

        const grid = document.getElementById('catalog-grid');
        const search = document.getElementById('media-search');
        const empty = document.getElementById('empty-search');
        const filterButtons = [...container.querySelectorAll('.filter-btn')];

        let activeFilter = 'all';

        function renderCatalog() {
            const keyword = search.value.trim().toLowerCase();

            const filtered = mediaList.filter(media => {
                const matchesKeyword =
                    String(media.title ?? '').toLowerCase().includes(keyword) ||
                    String(media.description ?? '').toLowerCase().includes(keyword);

                const matchesFilter =
                    activeFilter === 'all' || getType(media) === activeFilter;

                return matchesKeyword && matchesFilter;
            });

            grid.innerHTML = filtered.map(media => `
                <article class="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-300 hover:-translate-y-1 hover:border-purple-500/70 hover:shadow-xl hover:shadow-purple-950/30">
                    <div class="relative aspect-[2/3] overflow-hidden bg-slate-800">
                        ${getPoster(media)}
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-80"></div>
                        <span class="absolute left-3 top-3 rounded-lg bg-purple-600/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                            ${escapeHtml(media.type)}
                        </span>
                        <span class="absolute bottom-3 left-3 text-xs font-semibold text-white">
                            ${escapeHtml(media.release_year || 'Tahun tidak tersedia')}
                        </span>
                    </div>

                    <div class="p-4">
                        <h3 class="line-clamp-1 text-base font-extrabold text-white transition group-hover:text-purple-400">
                            ${escapeHtml(media.title)}
                        </h3>
                        <p class="mt-2 line-clamp-3 min-h-[60px] text-xs leading-5 text-slate-400">
                            ${escapeHtml(media.description || 'Belum ada deskripsi untuk konten ini.')}
                        </p>
                    </div>
                </article>
            `).join('');

            empty.classList.toggle('hidden', filtered.length !== 0);
            grid.classList.toggle('hidden', filtered.length === 0);
        }

        search.addEventListener('input', renderCatalog);

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                activeFilter = button.dataset.filter;

                filterButtons.forEach(item => {
                    item.className = item === button
                        ? 'filter-btn rounded-full bg-purple-600 px-5 py-2 text-sm font-bold text-white'
                        : 'filter-btn rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-sm font-bold text-slate-300 transition hover:border-purple-500';
                });

                renderCatalog();
            });
        });

        renderCatalog();

    } catch (error) {
        console.error('FlipPlay Home Error:', error);
        container.innerHTML = `
            <div class="rounded-2xl border border-red-900 bg-red-950/30 p-8 text-center">
                <h2 class="text-xl font-bold text-red-400">Gagal memuat FlipPlay</h2>
                <p class="mt-2 text-sm text-slate-400">Periksa koneksi server dan API Laravel.</p>
            </div>
        `;
    }
}
