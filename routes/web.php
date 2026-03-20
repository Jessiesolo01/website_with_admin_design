<?php

use Illuminate\Support\Facades\Route;

Route::get('/admin{any?}', function () {
    return view('welcomeApi');
})->where('any', '.*');


// API Routes
Route::prefix('api')->group(function () {
    Route::get('/events/list', [App\Http\Controllers\EventController::class, 'listEventsWithPagination']);
    Route::get('/events/upcoming', [App\Http\Controllers\EventController::class, 'upcomingEvents']);
    Route::get('/posts/list', [App\Http\Controllers\PostController::class, 'listPublicPostsWithPagination']);
    Route::get('/event/{id}', [App\Http\Controllers\EventController::class, 'getEvent']);

});

// React Routes
Route::view('/', 'welcome');
Route::view('/events/list', 'welcome');
Route::view('/event/{id}', 'welcome');
Route::view('/upcoming-events', 'welcome');
Route::view('/posts/list', 'welcome');
Route::view('/gallery', 'welcome');
