<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Hash;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function login(Request $request)
{
    $request->validate([
        'email' => 'required|email',
        'password' => 'required'
    ]);

    $user = \App\Models\User::where('Email', $request->email)->first();

    if (!$user) {
        return response()->json([
            'message' => 'User not found'
        ], 401);
    }

    if (!Hash::check($request->password, $user->PasswordHash)) {
        return response()->json([
            'message' => 'Invalid password'
        ], 401);
    }

    $token = auth()->login($user);

    return response()->json([
        'token' => $token,
        'user' => $user
    ]);
}
}