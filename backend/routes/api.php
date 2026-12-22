<?php

use App\Http\Controllers\Api\ApplicationController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ReadNotificationController;
use App\Http\Controllers\Api\SettingsController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:register');
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:login');

    Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
        Route::get('/me', [AuthController::class, 'me']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

Route::middleware(['auth:sanctum', 'throttle:api'])->group(function () {
    Route::apiResource('applications', ApplicationController::class);

    Route::patch('/settings', [SettingsController::class, 'update']);

    Route::get('/notifications/read', [ReadNotificationController::class, 'index']);
    Route::post('/notifications/read', [ReadNotificationController::class, 'store']);
    Route::delete('/notifications/read', [ReadNotificationController::class, 'destroy']);
});
