@extends('layouts.app')

@section('title', 'Login - FlipPlay')

@section('content')
<div class="mx-auto max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8">
    <h1 class="mb-2 text-3xl font-bold">Welcome Back!</h1>
    <p class="mb-8 text-slate-400">Login to your FlipPlay account.</p>

    <form id="login-form" class="space-y-5">
        <div>
            <label class="mb-2 block text-sm">Email</label>
            <input type="email" name="email" required
                class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-purple-500">
            <p class="mt-1 text-sm text-red-400" data-error="email"></p>
        </div>

        <div>
            <label class="mb-2 block text-sm">Password</label>
            <input type="password" name="password" required
                class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-purple-500">
            <p class="mt-1 text-sm text-red-400" data-error="password"></p>
        </div>

        <p id="login-message" class="text-sm text-red-400"></p>

        <button type="submit" class="w-full rounded-lg bg-purple-600 py-3 font-semibold hover:bg-purple-500">
            Login
        </button>
    </form>

    <p class="mt-6 text-center text-sm text-slate-400">
        Don't have an account?
        <a href="{{ route('register') }}" class="text-purple-400">Register</a>
    </p>
</div>
@endsection
