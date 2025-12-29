<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Cache;
use Throwable;

class FirebaseAuthController extends Controller
{
    public function signIn(Request $request)
    {
        $idToken = $request->input('idToken');
        $projectId = env('FIREBASE_PROJECT_ID');

        if (!$projectId) {
            return response()->json(['error' => 'Firebase Project ID not configured.'], 500);
        }

        try {
            // Allow 60 seconds of value drift for clock skew
            JWT::$leeway = 60;

            // Fetch Google's public keys (cached for 24h)
            $keys = Cache::remember('firebase_google_keys', 86400, function () {
                return Http::get('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com')->json();
            });

            // Decode and verify the token
            // Note: firebase/php-jwt v6+ requires an array of Key objects
            $decoded = JWT::decode($idToken, array_map(function ($cert) {
                return new Key($cert, 'RS256');
            }, $keys));

            // Validate Audience and Issuer
            if ($decoded->aud !== $projectId) {
                throw new \Exception('Invalid audience.');
            }

            if ($decoded->iss !== "https://securetoken.google.com/{$projectId}") {
                throw new \Exception('Invalid issuer.');
            }

            $firebaseUid = $decoded->sub;
            $email = $decoded->email ?? null;
            $name = $decoded->name ?? ($email ? explode('@', $email)[0] : 'User');

            if (!$email) {
                return response()->json(['error' => 'Email not found in token.'], 400);
            }

            $user = User::firstOrCreate(
                ['firebase_uid' => $firebaseUid],
                [
                    'name' => $name,
                    'email' => $email,
                    'role' => 'admin',
                    'password' => null,
                ]
            );

            if (!$user->firebase_uid) {
                $user->update(['firebase_uid' => $firebaseUid]);
            }

            Auth::login($user);

            return redirect()->intended('/dashboard');

        } catch (Throwable $e) {
            if ($request->expectsJson()) {
                return response()->json([
                    'error' => 'Authentication failed: ' . $e->getMessage()
                ], 401);
            }

            return back()->withErrors([
                'idToken' => 'Authentication failed: ' . $e->getMessage()
            ]);
        }
    }
}
