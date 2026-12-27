
@extends('layouts.app')

@section('title', 'Creator Studio - FlipPlay')

@section('content')
<section class="mb-10">
    <p class="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-purple-400">
        FlipPlay Management
    </p>

    <div class="flex flex-wrap items-end justify-between gap-5">
        <div>
            <h1 class="text-4xl font-black text-white">
                Creator Studio
            </h1>
            <p class="mt-3 text-slate-400">
                Manage your movies and series collection.
            </p>
        </div>

        <button
            id="add-media-button"
            type="button"
            class="rounded-xl bg-purple-600 px-6 py-3 font-bold text-white transition hover:bg-purple-500"
        >
            + Add New Content
        </button>
    </div>
</section>

<div id="creator-message" class="mb-6 hidden rounded-xl border p-4 text-sm"></div>

<section class="rounded-2xl border border-slate-800 bg-slate-900 p-6">
    <div class="mb-6">
        <h2 class="text-xl font-bold text-white">Your Collection</h2>
        <p class="mt-1 text-sm text-slate-400">
            Manage the content published on FlipPlay.
        </p>
    </div>

    <div id="creator-media-list">
        <p class="text-slate-400">Memuat konten...</p>
    </div>
</section>

<div
    id="media-modal"
    class="fixed inset-0 z-50 hidden items-center justify-center overflow-y-auto bg-black/80 p-4"
>
    <div class="my-8 w-full max-w-2xl rounded-2xl border border-slate-700 bg-slate-900 p-6">
        <div class="mb-6 flex items-center justify-between">
            <h2 id="media-form-title" class="text-2xl font-bold text-white">
                Add New Content
            </h2>

            <button
                id="close-media-modal"
                type="button"
                class="text-2xl text-slate-400 hover:text-white"
            >
                &times;
            </button>
        </div>

        <form id="media-form" enctype="multipart/form-data">
            <input type="hidden" id="media-id" name="media_id">

            <div class="mb-4">
                <label for="media-title" class="mb-2 block text-sm font-semibold text-slate-300">
                    Title
                </label>
                <input
                    id="media-title"
                    name="title"
                    type="text"
                    required
                    class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-purple-500"
                    placeholder="Enter content title"
                >
                <p data-error="title" class="mt-1 text-sm text-red-400"></p>
            </div>

            <div class="mb-5 rounded-xl border border-purple-500/30 bg-purple-500/5 p-4">
                <label for="tmdb-search-input" class="mb-2 block text-sm font-semibold text-purple-300">
                    Cari Film & Serial dari TMDB
                </label>
                <div class="flex gap-2">
                    <input
                        id="tmdb-search-input"
                        type="text"
                        placeholder="Contoh: Interstellar, Naruto, Avengers..."
                        class="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-purple-500"
                    >
                    <button
                        type="button"
                        id="tmdb-search-button"
                        class="rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white hover:bg-purple-500"
                    >
                        Cari
                    </button>
                </div>
                <p id="tmdb-search-message" class="mt-2 text-sm text-slate-400"></p>
                <div id="tmdb-search-results" class="mt-3 grid gap-3"></div>
            </div>

            <div class="mb-4">
                <label for="media-type" class="mb-2 block text-sm font-semibold text-slate-300">
                    Content Type
                </label>
                <select
                    id="media-type"
                    name="type"
                    required
                    class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-purple-500"
                >
                    <option value="movie">Movie</option>
                    <option value="series">Series</option>
                </select>
                <p data-error="type" class="mt-1 text-sm text-red-400"></p>
            </div>

            <div class="mb-4">
                <label for="media-year" class="mb-2 block text-sm font-semibold text-slate-300">
                    Release Year
                </label>
                <input
                    id="media-year"
                    name="release_year"
                    type="number"
                    min="1888"
                    class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-purple-500"
                    placeholder="Example: 2026"
                >
                <p data-error="release_year" class="mt-1 text-sm text-red-400"></p>
            </div>

            <div class="mb-4">
                <label for="media-description" class="mb-2 block text-sm font-semibold text-slate-300">
                    Description
                </label>
                <textarea
                    id="media-description"
                    name="description"
                    rows="4"
                    class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-purple-500"
                    placeholder="Write a content description..."
                ></textarea>
                <p data-error="description" class="mt-1 text-sm text-red-400"></p>
            </div>

            <div class="mb-5">
                <label for="media-poster" class="mb-2 block text-sm font-semibold text-slate-300">
                    Poster
                </label>
                <input
                    id="media-poster"
                    name="poster"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    class="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-300"
                >
                <p class="mt-1 text-xs text-slate-500">
                    JPG, JPEG, PNG, or WEBP. Maximum 5 MB.
                </p>
                <p data-error="poster" class="mt-1 text-sm text-red-400"></p>

                <img
                    id="poster-preview"
                    src=""
                    alt="Poster preview"
                    class="mt-4 hidden max-h-64 rounded-xl object-contain"
                >
            </div>

            <div class="flex flex-wrap justify-end gap-3">
                <button
                    id="cancel-media-button"
                    type="button"
                    class="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-slate-300 hover:bg-slate-800"
                >
                    Cancel
                </button>

                <button
                    id="save-media-button"
                    type="submit"
                    class="rounded-xl bg-purple-600 px-6 py-3 font-bold text-white hover:bg-purple-500"
                >
                    Save Content
                </button>
            </div>
        </form>
    </div>
</div>
@endsection
