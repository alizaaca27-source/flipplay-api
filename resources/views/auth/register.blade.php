@extends('layouts.app')

@section('title', 'Register - FlipPlay')

@section('content')
<div class="mx-auto max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8">
    <h1 class="mb-2 text-3xl font-bold">Create Account</h1>
    <p class="mb-8 text-slate-400">Join FlipPlay and explore new stories.</p>

    <form id="register-form" class="space-y-5">
        <div>
            <label class="mb-2 block text-sm">Name</label>
            <input type="text" name="name" required
                class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-purple-500">
            <p class="mt-1 text-sm text-red-400" data-error="name"></p>
        </div>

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

        <div>
            <label class="mb-2 block text-sm">Confirm Password</label>
            <input type="password" name="password_confirmation" required
                class="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-purple-500">
        </div>

        <p id="register-message" class="text-sm text-red-400"></p>

        <button type="submit" class="w-full rounded-lg bg-purple-600 py-3 font-semibold hover:bg-purple-500">
            Register
        </button>
    </form>

    <p class="mt-6 text-center text-sm text-slate-400">
        Already have an account?
        <a href="{{ route('login') }}" class="text-purple-400">Login</a>
    </p>
</div>
@endsection
