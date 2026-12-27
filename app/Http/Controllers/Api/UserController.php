<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function showCollection(Request $request, User $user)
    {
        if ((int) $request->user()->id !== (int) $user->id) {
            return response()->json([
                'message' => 'You can only view your own collection.',
            ], 403);
        }

        $user->load('media');

        return new UserResource($user);
    }
}
