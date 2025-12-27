<?php

use App\Http\Controllers\Auth\UserAuthController;
use App\Http\Controllers\Auth\ForgotPasswordController;
use App\Http\Controllers\Auth\PasswordResetController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\PostController;
use Illuminate\Support\Facades\Route;

// API Routes (excluded from CSRF)
// Route::prefix('api')->group(function () {
    // Admin Auth Routes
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
        });
    });
    
    // Public event routes
    Route::get('/events', [EventController::class, 'listEvents']);
    Route::get('/events/upcoming', [EventController::class, 'upcomingEvents']);
    Route::get('/events/past', [EventController::class, 'pastEvents']);
    Route::get('/events/free', [EventController::class, 'freeEvents']);
    Route::get('/event/{id}', [EventController::class, 'getEvent']);
    Route::post('/contact', [ContactController::class, 'submitContact']);
    Route::get('/contact', [ContactController::class, 'index']);


// });


// // React App Routes - This should be LAST
// Route::get('/admin{any?}', function () {
//     return view('welcomeApi');
// })->where('any', '.*');

// // Optional: Redirect root to admin
// Route::get('/', function () {
//      return view('welcome');

// });

// use App\Http\Controllers\Auth\UserAuthController;
// use App\Http\Controllers\Auth\ForgotPasswordController;
// use App\Http\Controllers\Auth\PasswordResetController;
// use App\Http\Controllers\EventController;
// use Illuminate\Support\Facades\Route;

// // React App Routes
// Route::get('/', function () {
//     return view('welcome'); // Frontend app
// });

// Route::get('/admin{any?}', function () {
//     return view('welcomeApi'); // Admin React app
// })->where('any', '.*');

// // API Routes
// Route::prefix('api')->group(function () {
//     // Admin Auth Routes
//     Route::prefix('admin')->group(function () {
//         // Authentication
//         Route::post('/login', [UserAuthController::class, 'login']);
//         Route::post('/register', [UserAuthController::class, 'register']);
//         Route::post('/forgot-password', [ForgotPasswordController::class, 'sendResetLinkEmail']);
//         Route::post('/reset-password', [PasswordResetController::class, 'resetPassword']);
        
//         // Protected Routes (add these later)
//         Route::middleware(['auth:sanctum'])->group(function () {
//             Route::post('/logout', [UserAuthController::class, 'logout']);
//             Route::get('/user', [UserAuthController::class, 'user']);
//             Route::put('/profile', [AuthController::class, 'updateProfile']);
//         // Event management
//         Route::post('/event', [EventController::class, 'createEvent']);
//         Route::put('/event/{id}', [EventController::class, 'updateEvent']);
//         Route::delete('/event/{id}', [EventController::class, 'deleteEvent']);
//     Route::get('/events', [EventController::class, 'listEvents']);

//         });
//     });
    
//     // Public event routes (if any)
//     Route::get('/events', [EventController::class, 'listEvents']);
// Route::get('/events/upcoming', [EventController::class, 'upcomingEvents']);
// Route::get('/events/past', [EventController::class, 'pastEvents']);
// Route::get('/events/free', [EventController::class, 'freeEvents']);
// Route::get('/event/{id}', [EventController::class, 'getEvent']);
// });
