<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

use App\Http\Controllers\StudentController;
use App\Http\Controllers\Auth\FirebaseAuthController;

Route::get('/', function () {
    return redirect()->route('login');
})->name('home');

Route::post('/auth/firebase', [FirebaseAuthController::class, 'signIn'])->name('auth.firebase');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        $studentCount = \App\Models\Student::count();
        return Inertia::render('dashboard', [
            'studentCount' => $studentCount
        ]);
    })->name('dashboard');

    Route::resource('students', StudentController::class)->middleware('role:admin');
});

require __DIR__ . '/settings.php';
