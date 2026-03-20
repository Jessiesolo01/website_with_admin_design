<?php

use App\Http\Controllers\Auth\UserAuthController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;


Route::prefix('admin')->group(function () {
    // Authentication
    Route::post('/login', [UserAuthController::class, 'login']);
    Route::post('/register', [UserAuthController::class, 'register']);
    Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLinkEmail']);
    Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
    
    Route::get('/dashboard-stats', [EventController::class, 'dashboardStats']);

    // Protected Routes
    Route::middleware(['auth:sanctum'])->group(function () {
        Route::post('/logout', [UserAuthController::class, 'logout']);
        Route::get('/user', [UserAuthController::class, 'user']);
        Route::get('/profile', [UserAuthController::class, 'getProfile']);
        Route::put('/update-profile', [UserAuthController::class, 'updateProfile']);
            // Super admin only routes
        // Route::middleware(['super_admin'])->group(function () {
            Route::post('/users/create', [UserAuthController::class, 'createUser']);
            Route::get('/users', [UserAuthController::class, 'getUsers']);
            Route::delete('/users/delete/{id}', [UserAuthController::class, 'deleteUser']);
        // });
        
        // Event management
        Route::post('/event/create', [EventController::class, 'createEvent']);
        Route::put('/event/update/{id}', [EventController::class, 'updateEvent']);
        Route::delete('/event/delete/{id}', [EventController::class, 'deleteEvent']);
        Route::get('/events', [EventController::class, 'listEvents']);
        Route::get('/events/upcoming', [EventController::class, 'upcomingEvents']);
        Route::get('/events/past', [EventController::class, 'pastEvents']);
        Route::get('/events/free', [EventController::class, 'freeEvents']);
        Route::get('/event/{id}', [EventController::class, 'getEvent']);
        Route::get('/contacts', [ContactController::class, 'listContacts']);
        Route::get('/contacts/{id}', [ContactController::class, 'viewContact']);
        Route::delete('/contacts/delete/{id}', [ContactController::class, 'deleteContact']);
        Route::get('/posts', [PostController::class, 'listPosts']);
        Route::get('/posts/{id}', [PostController::class, 'viewPost']);
        Route::delete('/posts/delete/{id}', [PostController::class, 'deletePost']);
        Route::post('/posts/create', [PostController::class, 'createPost']);
        Route::put('/posts/update/{id}', [PostController::class, 'updatePost']);
        Route::get('/gallery', [GalleryController::class, 'adminIndex']);
        Route::post('/gallery', [GalleryController::class, 'store']);
        // Route::post('/gallery/{id}', [GalleryController::class, 'update']); // POST with _method=PUT
        Route::put('/gallery/{id}', [GalleryController::class, 'update']);
        Route::delete('/gallery/{id}', [GalleryController::class, 'destroy']);
        Route::post('/gallery/update-order', [GalleryController::class, 'updateOrder']);
    });
});

// Public routes
Route::get('/events', [EventController::class, 'listEvents']);
Route::get('/events/list', [EventController::class, 'listEventsWithPagination']);
Route::get('/events/upcoming', [EventController::class, 'upcomingEvents']);
Route::get('/events/past', [EventController::class, 'pastEvents']);
Route::get('/events/free', [EventController::class, 'freeEvents']);
Route::get('/event/{id}', [EventController::class, 'getEvent']);
Route::post('/contact', [ContactController::class, 'submitContact']);
Route::get('/contact', [ContactController::class, 'index']);
Route::get('/posts', [PostController::class, 'listPublicPosts']);
Route::get('/posts/list', [PostController::class, 'listPublicPostsWithPagination']);
Route::get('/gallery', [GalleryController::class, 'index']);
Route::post('/gallery/{id}/view', [GalleryController::class, 'recordView']);

