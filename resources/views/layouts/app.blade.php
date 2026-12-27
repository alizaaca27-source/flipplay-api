@'
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="theme-color" content="#080b18">
    <title>@yield('title', 'FlipPlay')</title>
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="min-h-screen bg-[#080b18] text-white antialiased">

    <header class="sticky top-0 z-50 border-b border-white/10 bg-[#080b18]/95 backdrop-blur">
        <nav class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
            <a href="{{ route('home') }}" class="shrink-0 text-2xl font-black tracking-tight text-purple-400">
                FlipPlay<span class="text-white">.</span>
            </a>

            <div class="flex flex-wrap items-center justify-end gap-3 sm:gap-6">
                <a href="{{ route('home') }}" class="text-sm text-slate-300 transition hover:text-white">
                    Home
                </a>

                <a href="{{ route('login') }}" id="nav-login"
                   class="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold transition hover:bg-purple-500">
                    Login
                </a>

                <a href="{{ route('register') }}" id="nav-register"
                   class="text-sm text-slate-300 transition hover:text-white">
                    Register
                </a>

                <a href="{{ route('creator') }}" id="nav-creator"
                   class="hidden text-sm font-semibold text-purple-400 transition hover:text-purple-300">
                    Creator Studio
                </a>

                <button id="nav-logout" type="button"
                    class="hidden rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/10">
                    Logout
                </button>
            </div>
        </nav>
    </header>

    <main class="mx-auto min-h-[80vh] max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        @yield('content')
    </main>

    <footer class="border-t border-white/10 px-5 py-7 text-center text-sm text-slate-500">
        © {{ date('Y') }} FlipPlay. Discover your next favorite story.
    </footer>

</body>
</html>
'@ | Set-Content -Encoding UTF8 .\resources\views\layouts\app.blade.php