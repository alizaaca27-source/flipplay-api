<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\MediaController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\TmdbController;
use Illuminate\Support\Facades\Route;

// ==========================================
// PUBLIC ROUTES
// ==========================================

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{media}', [MediaController::class, 'show']);


// ==========================================
// AUTHENTICATED ROUTES
// ==========================================

Route::middleware('auth:api')->group(function () {

    // Authentication
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    // User Collection
    Route::post(
        '/users/{user}/collection/{media}',
        [MediaController::class, 'addToCollection']
    );

    Route::delete(
        '/users/{user}/collection/{media}',
        [MediaController::class, 'removeFromCollection']
    );

    Route::get(
        '/users/{user}/collection',
        [UserController::class, 'showCollection']
    );


// ==========================================
// CREATOR STUDIO - CREATOR ONLY
// ==========================================

    Route::middleware('role:creator')
        ->prefix('creator')
        ->group(function () {

            Route::get('/tmdb/search', [TmdbController::class, 'search']);
            Route::get('/tmdb/poster', [TmdbController::class, 'poster']);

            Route::get('/media', [MediaController::class, 'index']);
            Route::post('/media', [MediaController::class, 'store']);

            Route::get('/media/{media}', [MediaController::class, 'show']);
            Route::put('/media/{media}', [MediaController::class, 'update']);
            Route::patch('/media/{media}', [MediaController::class, 'update']);
            Route::delete('/media/{media}', [MediaController::class, 'destroy']);

        });

});

