
@extends('layouts.app')

@section('title', 'FlipPlay - Discover Stories')

@section('content')

{{-- HERO SECTION --}}
<section class="relative mb-16 overflow-hidden rounded-3xl border border-purple-900/40 bg-gradient-to-br from-purple-950 via-slate-900 to-slate-950 px-7 py-16 md:px-14 md:py-20">
    <div class="relative z-10 max-w-3xl">
        <p class="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-purple-300">
            Your Entertainment Destination
        </p>

        <h1 class="text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
            Every Story Has
            <span class="block text-purple-400">A Place Here.</span>
        </h1>

        <p class="mt-6 max-w-xl text-base leading-7 text-slate-300">
            Discover movies and series, explore new stories,
            and find your next favorite entertainment on FlipPlay.
        </p>

        <a href="#explore"
           class="mt-8 inline-flex rounded-xl bg-purple-600 px-6 py-3 font-bold text-white transition hover:bg-purple-500">
            Explore Collection
        </a>
    </div>

    <div class="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-purple-600/20 blur-3xl"></div>
    <div class="pointer-events-none absolute -bottom-32 right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl"></div>
</section>

{{-- COLLECTION SECTION --}}
<section id="explore" class="scroll-mt-8">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
            <p class="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
                Browse and discover
            </p>

            <h2 class="text-3xl font-extrabold text-white">
                Explore Collection
            </h2>

            <p class="mt-2 text-sm text-slate-400">
                Find something worth watching.
            </p>
        </div>

        <span class="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-300">
            Movies & Series
        </span>
    </div>

    {{-- PENTING: Jangan tambahkan class grid di sini.
         Grid dibuat oleh home.js --}}
    <div id="media-list">
        <p class="text-slate-400">Memuat koleksi FlipPlay...</p>
    </div>
</section>

@endsection
