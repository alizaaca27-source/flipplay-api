<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class TmdbController extends Controller
{
    public function search(Request $request)
    {
        $validated = $request->validate([
            'query' => ['required', 'string', 'max:150'],
        ]);

        $token = config('services.tmdb.token');

        if (!$token) {
            return response()->json([
                'message' => 'TMDB token belum dikonfigurasi.',
            ], 500);
        }

        try {
            $response = Http::withToken($token)
                ->acceptJson()
                ->timeout(20)
                ->get('https://api.themoviedb.org/3/search/multi', [
                    'query' => $validated['query'],
                    'include_adult' => false,
                    'language' => 'en-US',
                    'page' => 1,
                ]);

            if (!$response->successful()) {
                return response()->json([
                    'message' => 'TMDB gagal memberikan hasil pencarian.',
                    'status' => $response->status(),
                ], 502);
            }

            $results = collect($response->json('results', []))
                ->filter(fn ($item) => in_array(
                    $item['media_type'] ?? '',
                    ['movie', 'tv']
                ))
                ->map(function ($item) {
                    $type = $item['media_type'];
                    $date = $type === 'movie'
                        ? ($item['release_date'] ?? null)
                        : ($item['first_air_date'] ?? null);

                    $posterPath = $item['poster_path'] ?? null;

                    return [
                        'id' => $item['id'],
                        'title' => $type === 'movie'
                            ? ($item['title'] ?? '')
                            : ($item['name'] ?? ''),
                        'type' => $type === 'movie' ? 'movie' : 'series',
                        'release_year' => $date
                            ? (int) substr($date, 0, 4)
                            : null,
                        'description' => $item['overview'] ?? '',
                        'poster_path' => $posterPath,
                        'poster_url' => $posterPath
                            ? 'https://image.tmdb.org/t/p/w500' . $posterPath
                            : null,
                    ];
                })
                ->values();

            return response()->json([
                'data' => $results,
            ]);
        } catch (\Throwable $error) {
            report($error);

            return response()->json([
                'message' => 'Tidak dapat menghubungi TMDB.',
            ], 502);
        }
    }

    public function poster(Request $request)
    {
        $validated = $request->validate([
            'path' => [
                'required',
                'string',
                'max:200',
                'regex:/^\/[A-Za-z0-9_\/.-]+$/',
            ],
        ]);

        try {
            $response = Http::timeout(20)
                ->get('https://image.tmdb.org/t/p/w500' . $validated['path']);

            if (!$response->successful()) {
                return response()->json([
                    'message' => 'Poster tidak dapat diambil dari TMDB.',
                ], 502);
            }

            $contentType = $response->header('Content-Type');

            if (!in_array($contentType, [
                'image/jpeg',
                'image/png',
                'image/webp',
            ])) {
                return response()->json([
                    'message' => 'Format poster tidak didukung.',
                ], 502);
            }

            return response($response->body(), 200)
                ->header('Content-Type', $contentType)
                ->header('Cache-Control', 'private, max-age=3600');
        } catch (\Throwable $error) {
            report($error);

            return response()->json([
                'message' => 'Gagal mengambil poster TMDB.',
            ], 502);
        }
    }
}
