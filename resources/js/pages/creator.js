import api from '../services/api';

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
        };

        return entities[character];
    });
}

export function initializeCreatorPage() {
    const container = document.getElementById('creator-media-list');

    if (!container) return;

    // Route guard frontend
    const token = localStorage.getItem('flipplay_token');
    const userData = localStorage.getItem('flipplay_user');

    if (!token || !userData) {
        sessionStorage.setItem(
            'flipplay_message',
            'Silakan login terlebih dahulu untuk mengakses Creator Studio.'
        );
        window.location.replace('/login');
        return;
    }

    let currentUser;

    try {
        currentUser = JSON.parse(userData);
    } catch {
        localStorage.removeItem('flipplay_user');
        sessionStorage.setItem(
            'flipplay_message',
            'Data sesi tidak valid. Silakan login kembali.'
        );
        window.location.replace('/login');
        return;
    }

    if (currentUser.role !== 'creator') {
        sessionStorage.setItem(
            'flipplay_message',
            'Akses ditolak. Halaman ini hanya untuk Creator.'
        );
        window.location.replace('/login');
        return;
    }

    const modal = document.getElementById('media-modal');
    const form = document.getElementById('media-form');
    const message = document.getElementById('creator-message');
    const preview = document.getElementById('poster-preview');
    const posterInput = document.getElementById('media-poster');

    let editingId = null;
    let previewObjectUrl = null;

    function showMessage(text, success = false) {
        message.textContent = text;
        message.className = success
            ? 'mb-6 rounded-xl border border-green-800 bg-green-950/40 p-4 text-sm text-green-400'
            : 'mb-6 rounded-xl border border-red-800 bg-red-950/40 p-4 text-sm text-red-400';
    }

    function clearErrors() {
        form.querySelectorAll('[data-error]').forEach((element) => {
            element.textContent = '';
        });
    }

    function showErrors(errors) {
        Object.entries(errors || {}).forEach(([field, messages]) => {
            const element = form.querySelector(`[data-error="${field}"]`);

            if (element) {
                element.textContent = Array.isArray(messages)
                    ? messages.join(' ')
                    : messages;
            }
        });
    }

    function clearPreviewObjectUrl() {
        if (previewObjectUrl) {
            URL.revokeObjectURL(previewObjectUrl);
            previewObjectUrl = null;
        }
    }

    function openModal(media = null) {
        form.reset();
        clearErrors();
        clearPreviewObjectUrl();

        preview.src = '';
        preview.classList.add('hidden');

        editingId = media?.id ?? null;

        document.getElementById('media-form-title').textContent =
            editingId ? 'Edit Content' : 'Add New Content';

        document.getElementById('save-media-button').textContent =
            editingId ? 'Update Content' : 'Save Content';

        if (media) {
            document.getElementById('media-title').value =
                media.title ?? '';

            document.getElementById('media-type').value =
                media.type ?? 'movie';

            document.getElementById('media-year').value =
                media.release_year ?? '';

            document.getElementById('media-description').value =
                media.description ?? '';

            if (media.poster_url) {
                preview.src = media.poster_url;
                preview.classList.remove('hidden');
            }
        }

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');

        form.reset();
        clearErrors();
        clearPreviewObjectUrl();

        preview.src = '';
        preview.classList.add('hidden');

        editingId = null;
    }

    async function loadMedia() {
        container.innerHTML =
            '<p class="text-slate-400">Memuat konten...</p>';

        try {
            const response = await api.get('/creator/media');
            const mediaList = response.data.data ?? [];

            if (!mediaList.length) {
                container.innerHTML = `
                    <div class="rounded-xl border border-slate-800 p-10 text-center">
                        <h3 class="text-lg font-bold text-white">
                            Belum ada konten
                        </h3>
                        <p class="mt-2 text-sm text-slate-400">
                            Tambahkan film atau series pertama kamu.
                        </p>
                    </div>
                `;
                return;
            }

            container.innerHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full text-left text-sm">
                        <thead class="border-b border-slate-700 text-slate-400">
                            <tr>
                                <th class="px-4 py-4">Content</th>
                                <th class="px-4 py-4">Type</th>
                                <th class="px-4 py-4">Year</th>
                                <th class="px-4 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody class="divide-y divide-slate-800">
                            ${mediaList.map((media) => `
                                <tr>
                                    <td class="px-4 py-4">
                                        <div class="flex items-center gap-3">
                                            ${media.poster_url ? `
                                                <img
                                                    src="${escapeHtml(media.poster_url)}"
                                                    alt="${escapeHtml(media.title)}"
                                                    class="h-16 w-12 rounded-lg object-cover"
                                                >
                                            ` : ''}

                                            <span class="font-semibold text-white">
                                                ${escapeHtml(media.title)}
                                            </span>
                                        </div>
                                    </td>

                                    <td class="px-4 py-4 uppercase text-purple-400">
                                        ${escapeHtml(media.type)}
                                    </td>

                                    <td class="px-4 py-4 text-slate-300">
                                        ${escapeHtml(media.release_year || '-')}
                                    </td>

                                    <td class="px-4 py-4">
                                        <div class="flex gap-2">
                                            <button
                                                type="button"
                                                data-edit="${Number(media.id)}"
                                                class="rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white hover:bg-blue-500"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                data-delete="${Number(media.id)}"
                                                class="rounded-lg bg-red-600 px-3 py-2 text-xs font-bold text-white hover:bg-red-500"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            `;
        } catch (error) {
            console.error('Load creator media:', error);

            if (error.response?.status === 403) {
                container.innerHTML =
                    '<p class="text-red-400">Akun kamu tidak memiliki akses Creator Studio.</p>';
                return;
            }

            container.innerHTML =
                '<p class="text-red-400">Gagal memuat konten. Periksa koneksi API.</p>';
        }
    }

    document.getElementById('add-media-button')
        .addEventListener('click', () => openModal());

    document.getElementById('close-media-modal')
        .addEventListener('click', closeModal);

    document.getElementById('cancel-media-button')
        .addEventListener('click', closeModal);

    // TMDB Search
    const tmdbInput = document.getElementById('tmdb-search-input');
    const tmdbButton = document.getElementById('tmdb-search-button');
    const tmdbMessage = document.getElementById('tmdb-search-message');
    const tmdbResults = document.getElementById('tmdb-search-results');

    async function searchTmdb() {
        const query = tmdbInput.value.trim();

        if (!query) {
            tmdbMessage.textContent = 'Masukkan judul film atau serial.';
            return;
        }

        tmdbButton.disabled = true;
        tmdbButton.textContent = 'Mencari...';
        tmdbMessage.textContent = 'Mengambil data dari TMDB...';
        tmdbResults.innerHTML = '';

        try {
            const response = await api.get('/creator/tmdb/search', {
                params: { query }
            });

            const results = response.data.data ?? [];

            if (!results.length) {
                tmdbMessage.textContent = 'Film atau serial tidak ditemukan.';
                return;
            }

            tmdbMessage.textContent = `${results.length} hasil ditemukan. Pilih salah satu:`;

            tmdbResults.innerHTML = results.map((item, index) => `
                <button
                    type="button"
                    data-tmdb-index="${index}"
                    class="flex w-full gap-3 rounded-xl border border-slate-700 bg-slate-900 p-3 text-left hover:border-purple-500"
                >
                    ${item.poster_url ? `
                        <img
                            src="${escapeHtml(item.poster_url)}"
                            class="h-24 w-16 rounded-lg object-cover"
                            alt="${escapeHtml(item.title)}"
                        >
                    ` : ''}
                    <span class="min-w-0">
                        <strong class="block text-white">${escapeHtml(item.title)}</strong>
                        <span class="mt-1 block text-xs uppercase text-purple-400">
                            ${escapeHtml(item.type)}
                        </span>
                        <span class="mt-1 block text-sm text-slate-400">
                            ${escapeHtml(item.release_year || 'Tahun tidak tersedia')}
                        </span>
                        <span class="mt-2 block text-xs text-slate-400">
                            ${escapeHtml(item.description || 'Tidak ada deskripsi.').slice(0, 180)}
                        </span>
                    </span>
                </button>
            `).join('');

            tmdbResults.querySelectorAll('[data-tmdb-index]').forEach((button) => {
                button.addEventListener('click', async () => {
                    const item = results[Number(button.dataset.tmdbIndex)];

                    document.getElementById('media-title').value = item.title;
                    document.getElementById('media-type').value = item.type;
                    document.getElementById('media-year').value = item.release_year ?? '';
                    document.getElementById('media-description').value = item.description ?? '';

                    if (item.poster_path) {
    try {
        const posterResponse = await api.get('/creator/tmdb/poster', {
            params: {
                path: item.poster_path
            },
            responseType: 'blob'
        });

        const blob = posterResponse.data;

console.log('TMDB POSTER DEBUG:', {
    type: blob.type,
    size: blob.size,
    isBlob: blob instanceof Blob
});
        const extension = blob.type === 'image/png'
            ? 'png'
            : blob.type === 'image/webp'
                ? 'webp'
                : 'jpg';

        const file = new File(
            [blob],
            `tmdb-poster-${item.id}.${extension}`,
            { type: blob.type || 'image/jpeg' }
        );

        const transfer = new DataTransfer();
        transfer.items.add(file);

        posterInput.files = transfer.files;
        posterInput.dispatchEvent(
            new Event('change', { bubbles: true })
        );

    } catch (error) {
        console.error('TMDB poster:', error);

        tmdbMessage.textContent =
            'Data terisi, tetapi poster gagal diambil. Silakan pilih poster secara manual.';

        return;
    }
}
                    tmdbMessage.textContent = 'Data berhasil dimasukkan ke form. Periksa lalu simpan.';
                    tmdbResults.innerHTML = '';
                });
            });

        } catch (error) {
            console.error('TMDB search:', error);
            tmdbMessage.textContent =
                error.response?.data?.message || 'Pencarian TMDB gagal.';
        } finally {
            tmdbButton.disabled = false;
            tmdbButton.textContent = 'Cari';
        }
    }

    tmdbButton.addEventListener('click', searchTmdb);

    tmdbInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            searchTmdb();
        }
    });

    posterInput.addEventListener('change', () => {
        const file = posterInput.files[0];

        clearPreviewObjectUrl();

        if (!file) {
            preview.src = '';
            preview.classList.add('hidden');
            return;
        }

        previewObjectUrl = URL.createObjectURL(file);
        preview.src = previewObjectUrl;
        preview.classList.remove('hidden');
    });

    container.addEventListener('click', async (event) => {
        if (!(event.target instanceof Element)) return;

        const editButton = event.target.closest('[data-edit]');
        const deleteButton = event.target.closest('[data-delete]');

        if (editButton) {
            try {
                const response = await api.get(
                    `/creator/media/${editButton.dataset.edit}`
                );

                openModal(response.data.data ?? response.data);
            } catch (error) {
                console.error(error);
                showMessage('Gagal mengambil detail konten.');
            }
        }

        if (deleteButton) {
            const id = deleteButton.dataset.delete;

            if (!confirm('Yakin ingin menghapus konten ini?')) return;

            try {
                await api.delete(`/creator/media/${id}`);
                showMessage('Konten berhasil dihapus.', true);
                await loadMedia();
            } catch (error) {
                console.error(error);
                showMessage(
                    error.response?.data?.message ||
                    'Gagal menghapus konten.'
                );
            }
        }
    });

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        clearErrors();
        message.classList.add('hidden');

        const isEditing = Boolean(editingId);
        const currentEditingId = editingId;
        const button = document.getElementById('save-media-button');

        button.disabled = true;
        button.textContent = 'Saving...';

        const formData = new FormData(form);

        try {
            if (isEditing) {
                formData.append('_method', 'PUT');
                await api.post(
                    `/creator/media/${currentEditingId}`,
                    formData
                );
            } else {
                await api.post('/creator/media', formData);
            }

            closeModal();

            showMessage(
                isEditing
                    ? 'Konten berhasil diperbarui.'
                    : 'Konten berhasil ditambahkan.',
                true
            );

            await loadMedia();
        } catch (error) {
            console.error('Save creator media:', error);

            if (error.response?.status === 422) {
                showErrors(error.response.data.errors);
                showMessage('Periksa kembali data konten.');
            } else {
                showMessage(
                    error.response?.data?.message ||
                    'Gagal menyimpan konten.'
                );
            }
        } finally {
            button.disabled = false;
            button.textContent = isEditing
                ? 'Update Content'
                : 'Save Content';
        }
    });

    loadMedia();
}
