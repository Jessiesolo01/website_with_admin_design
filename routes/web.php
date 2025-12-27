<?php

use Illuminate\Support\Facades\Route;

// React app route
Route::get('/admin{any?}', function () {
    return view('welcomeApi');
})->where('any', '.*');

Route::get('/', function () {
    return view('welcome');
});

// Route::get('/admin/{any?}', function () {
//     return view('welcomeApi');
// })->where('any', '.*');

// Route::get('/', function () {
//     return view('welcome');
// });