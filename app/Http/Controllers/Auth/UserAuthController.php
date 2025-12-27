<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Password;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use App\Notifications\NewUserNotification;


class UserAuthController extends Controller
{
    // public function register(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'name' => 'required|string|max:255',
    //         'user_name' => 'required|string|max:255|unique:users',
    //         'email' => 'required|string|email|max:255|unique:users',
    //         'password' => 'required|string|min:8|confirmed',
    //         'role' => 'sometimes|in:user,admin',
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json(['errors' => $validator->errors()], 422);
    //     }

    //     $user = User::create([
    //         'name' => $request->name,
    //         'user_name' => $request->user_name,
    //         'email' => $request->email,
    //         'password' => Hash::make($request->password),
    //         'role' => $request->role ?? 'user',
    //     ]);

    //     $token = $user->createToken('auth-token')->plainTextToken;

    //     return response()->json([
    //         'user' => $user,
    //         'token' => $token
    //     ], 201);
    // }

    // public function login(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'email' => 'required|email',
    //         'password' => 'required',
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json(['errors' => $validator->errors()], 422);
    //     }

    //     if (Auth::attempt($request->only('email', 'password'))) {
    //         $user = User::where('email', $request->email)->first();
    //         $token = $user->createToken('auth-token')->plainTextToken;

    //         return response()->json([
    //             'user' => $user,
    //             'token' => $token
    //         ]);
    //     }

    //     return response()->json(['message' => 'Invalid credentials'], 401);
    // }

    public function register(Request $request)
{
    $validator = Validator::make($request->all(), [
        'name' => 'required|string|max:255',
        'user_name' => 'required|string|max:255|unique:users',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => [
            'required',
            'string',
            'min:8',
            'confirmed',
            'regex:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/', // Strong password
        ],
        'role' => 'sometimes|in:user,admin',
    ], [
        'password.regex' => 'Password must contain at least one uppercase letter, one lowercase letter, one number and one special character.',
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    $user = User::create([
        'name' => $request->name,
        'user_name' => $request->user_name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role' => $request->role ?? 'user',
    ]);

    return response()->json([
        'message' => 'Registration successful! Please login to continue.',
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
        ]
    ], 201);
}

// public function createUser(Request $request)
//     {
//         // Only super admin can access this
//         if (!$request->user()->isSuperAdmin()) {
//             return response()->json(['message' => 'Unauthorized'], 403);
//         }

//         $validator = Validator::make($request->all(), [
//             'name' => 'required|string|max:255',
//             'user_name' => 'required|string|max:255|unique:users',
//             'email' => 'required|string|email|max:255|unique:users',
//             'role' => 'required|in:admin,user',
//         ]);

//         if ($validator->fails()) {
//             return response()->json(['errors' => $validator->errors()], 422);
//         }

//         // Generate temporary password
//         $tempPassword = Str::random(12);

//         $user = User::create([
//             'name' => $request->name,
//             'user_name' => $request->user_name,
//             'email' => $request->email,
//             'password' => Hash::make($tempPassword), // Temporary password
//             'role' => $request->role,
//         ]);

//         // Send password reset email
//         $status = Password::sendResetLink(
//             ['email' => $user->email]
//         );

//         return response()->json([
//             'message' => $status == Password::RESET_LINK_SENT 
//                 ? 'User created successfully. Password reset link sent to email.' 
//                 : 'User created but failed to send password reset email.',
//             'user' => [
//                 'id' => $user->id,
//                 'name' => $user->name,
//                 'email' => $user->email,
//                 'role' => $user->role,
//             ]
//         ], 201);
        
//     }



    public function createUser(Request $request)
    {
        // Only super admin can access this
        if (!$request->user()->isSuperAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'user_name' => 'required|string|max:255|unique:users',
            'email' => 'required|string|email|max:255|unique:users',
            'role' => 'required|in:super_admin,admin,user',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        try {
            // Generate temporary password
            $tempPassword = Str::random(12);

            $user = User::create([
                'name' => $request->name,
                'user_name' => $request->user_name,
                'email' => $request->email,
                'password' => Hash::make($tempPassword),
                'role' => $request->role,
            ]);

            // Send email notification with temporary password
            $user->notify(new NewUserNotification($tempPassword, $user->name));

            return response()->json([
                'message' => 'User created successfully. Email sent with temporary password and reset instructions.',
                'user' => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'user_name' => $user->user_name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'created_at' => $user->created_at,
                ]
            ], 201);

        } catch (\Exception $e) {
            \Log::error('User creation error: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to create user: ' . $e->getMessage()
            ], 500);
        }
    }


    // Get all users (super admin only)
    public function getUsers(Request $request)
    {
        if (!$request->user()->isSuperAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $users = User::select('id', 'name', 'user_name', 'email', 'role', 'created_at')
            ->where('id', '!=', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->orderBy('name', 'asc')
            ->get();

        return response()->json(['users' => $users]);
    }

    // Delete user (super admin only)
    public function deleteUser(Request $request, $id)
    {
        if (!$request->user()->isSuperAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Prevent super admin from deleting themselves
        if ($request->user()->id == $id) {
            return response()->json(['message' => 'Cannot delete your own account'], 400);
        }

        $user = User::findOrFail($id);
        $user->delete();

        return response()->json(['message' => 'User deleted successfully']);
    }

    public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => 'required|email',
        'password' => 'required',
    ]);

    if (Auth::attempt($credentials)) {
        $user = Auth::user();
        $token = $user->createToken('auth-token')->plainTextToken;
        // $request->session()->regenerate();
        return response()->json([
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
            ]
        ]);
    }

    return response()->json(['message' => 'Invalid credentials'], 401);
}

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out successfully']);
    }

 public function user(Request $request)
{
    \Log::info('User method called', [
        'has_user' => !is_null($request->user()),
        'user_id' => $request->user()?->id,
        'headers' => $request->headers->all(),
        'token' => $request->bearerToken(),
    ]);

    $user = $request->user();
    
    if (!$user) {
        return response()->json([
            'error' => 'No authenticated user',
            'token_present' => !is_null($request->bearerToken())
        ], 401);
    }

    return response()->json([
        'id' => $user->id,
        'name' => $user->name,
        'email' => $user->email,
        'user_name' => $user->user_name,
        'role' => $user->role,
    ]);
}

public function getProfile(Request $request)
{
    $user = $request->user();
    
    return response()->json([
        'id' => $user->id,
        'name' => $user->name,
        'user_name' => $user->user_name,
        'email' => $user->email,
        'role' => $user->role,
        'created_at' => $user->created_at,
    ]);
}

// public function user(Request $request)
// {
//     \Log::info('User method called', [
//         'has_user' => !is_null($request->user()),
//         'user_id' => $request->user()?->id,
//     ]);

//     $user = $request->user();
    
//     if (!$user) {
//         return response()->json(['error' => 'No authenticated user'], 401);
//     }

//     return response()->json([
//         'id' => $user->id,
//         'name' => $user->name,
//         'email' => $user->email,
//         'role' => $user->role,
//     ]);
// }

// public function logout(Request $request)
// {
//     Auth::logout();
//     $request->session()->invalidate();
//     $request->session()->regenerateToken();

//     return response()->json(['message' => 'Logged out successfully']);
// }

public function updateProfile(Request $request)
{
    $user = $request->user();
    
    $validator = Validator::make($request->all(), [
        'name' => 'required|string|max:255',
        'user_name' => 'required|string|max:255|unique:users,user_name,' . $user->id,
        'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    $user->update($request->only('name', 'user_name', 'email'));

    return response()->json([
        'message' => 'Profile updated successfully',
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'user_name' => $user->user_name,
            'email' => $user->email,
            'role' => $user->role,
        ]
    ]);
}
    // public function updateProfile(Request $request)
    // {
    //     $user = $request->user();

    //     $validator = Validator::make($request->all(), [
    //         'name' => 'sometimes|string|max:255',
    //         'user_name' => 'sometimes|string|max:255|unique:users,user_name,' . $user->id,
    //         'email' => 'sometimes|string|email|max:255|unique:users,email,' . $user->id,
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json(['errors' => $validator->errors()], 422);
    //     }

    //     $user->update($request->all());

    //     return response()->json(['user' => $user, 'message' => 'Profile updated successfully']);
    // }
}