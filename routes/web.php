<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Public/Home');
})->name('home');

Route::redirect('/home', '/');

Route::get('/about', function () {
    return Inertia::render('Public/About');
})->name('about');

Route::get('/features', function () {
    return Inertia::render('Public/Features');
})->name('features');

Route::get('/services', function () {
    return Inertia::render('Public/Services');
})->name('services');

Route::get('/pricing', function () {
    return Inertia::render('Public/Pricing');
})->name('pricing');

Route::get('/contact', function () {
    return Inertia::render('Public/Contact');
})->name('contact');

Route::get('/farm-solutions', function () {
    return Inertia::render('Public/FarmSolutions');
})->name('farm-solutions');

Route::get('/login', function () {
    return Inertia::render('Auth/Login');
})->name('login');

Route::get('/admin/dashboard', function () {
    return Inertia::render('Admin/Dashboard', [
        'totalAnimals' => 128,
        'todayMilk' => 245,
        'totalEmployees' => 12,
        'monthlyProfit' => 78500,
    ]);
})->name('admin.dashboard');