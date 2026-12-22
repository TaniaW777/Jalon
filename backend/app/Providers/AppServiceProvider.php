<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        RateLimiter::for('login', function (Request $request) {
            $key = Str::lower((string) $request->input('email')).'|'.$request->ip();

            return Limit::perMinute(5)->by($key)->response(function (Request $request, array $headers) {
                return response()->json([
                    'code' => 'TOO_MANY_REQUESTS',
                    'message' => 'Trop de tentatives de connexion. Veuillez réessayer dans une minute.',
                ], 429, $headers);
            });
        });

        RateLimiter::for('register', function (Request $request) {
            return Limit::perMinute(5)->by((string) $request->ip())->response(function (Request $request, array $headers) {
                return response()->json([
                    'code' => 'TOO_MANY_REQUESTS',
                    'message' => "Trop de tentatives d'inscription. Veuillez réessayer dans une minute.",
                ], 429, $headers);
            });
        });

        RateLimiter::for('api', function (Request $request) {
            $key = $request->user()?->id ? 'user:'.$request->user()->id : 'ip:'.$request->ip();

            return Limit::perMinute(60)->by($key)->response(function (Request $request, array $headers) {
                return response()->json([
                    'code' => 'TOO_MANY_REQUESTS',
                    'message' => 'Trop de requêtes. Veuillez réessayer dans quelques instants.',
                ], 429, $headers);
            });
        });
    }
}
