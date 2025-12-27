<?php

// namespace App\Http\Controllers\Auth;

// use App\Http\Controllers\Controller;
// use Illuminate\Http\Request;
// use Illuminate\Support\Facades\Password;
// use Illuminate\Support\Facades\Validator;
// use Illuminate\Auth\Events\PasswordReset;
// use Illuminate\Support\Str;

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Password;
use App\Models\User;
use App\Notifications\ResetPasswordNotification;

class ForgotPasswordController extends Controller
{
    // public function sendResetLinkEmail(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'email' => 'required|email',
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json(['errors' => $validator->errors()], 422);
    //     }

    //     // Send password reset link
    //     $status = Password::sendResetLink(
    //         $request->only('email')
    //     );

    //     if ($status === Password::RESET_LINK_SENT) {
    //         return response()->json([
    //             'message' => 'Password reset link sent to your email'
    //         ]);
    //     }

    //     return response()->json([
    //         'message' => 'Unable to send reset link. Please try again.'
    //     ], 400);
    // }

//     public function sendResetLinkEmail(Request $request)
//     {
//         $validator = Validator::make($request->all(), [
//             'email' => 'required|email',
//         ]);

//         if ($validator->fails()) {
//             return response()->json(['errors' => $validator->errors()], 422);
//         }

//         // Find the user
//         $user = User::where('email', $request->email)->first();

//         if (!$user) {
//             // Return success even if user not found (for security)
//             return response()->json([
//                 'message' => 'If that email address exists in our system, we\'ve sent a password reset link to it.'
//             ]);
//         }

//         try {
//             // Generate reset token manually
//             $token = Password::createToken($user);
            
//             // Send our custom notification
//             $user->notify(new ResetPasswordNotification($token));

//             return response()->json([
//                 'message' => 'Password reset link sent to your email'
//             ]);

//         } catch (\Exception $e) {
//             \Log::error('Password reset error: ' . $e->getMessage());
//             return response()->json([
//                 'message' => 'Unable to send reset link. Please try again.'
//             ], 400);
//         }
//     }




public function sendResetLinkEmail(Request $request)
{
    $validator = Validator::make($request->all(), [
        'email' => 'required|email',
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    \Log::info('Password reset requested', ['email' => $request->email]);

    // Find the user
    $user = User::where('email', $request->email)->first();

    if (!$user) {
        \Log::warning('Password reset requested for non-existent email', ['email' => $request->email]);
        return response()->json([
            'message' => 'If that email address exists in our system, we\'ve sent a password reset link to it.'
        ]);
    }

    \Log::info('User found for password reset', ['user_id' => $user->id, 'email' => $user->email]);

    try {
        // Generate reset token manually
        $token = Password::createToken($user);
        \Log::info('Password reset token generated', ['user_id' => $user->id, 'token_prefix' => substr($token, 0, 10)]);
        
        // Send our custom notification
        $user->notify(new ResetPasswordNotification($token));
        
        \Log::info('Password reset notification sent successfully', ['user_id' => $user->id]);

        return response()->json([
            'message' => 'Password reset link sent to your email'
        ]);

    } catch (\Exception $e) {
        \Log::error('Password reset error: ' . $e->getMessage(), [
            'user_id' => $user->id ?? 'unknown',
            'email' => $request->email,
            'trace' => $e->getTraceAsString()
        ]);
        return response()->json([
            'message' => 'Unable to send reset link. Please try again.'
        ], 400);
    }
}
}
