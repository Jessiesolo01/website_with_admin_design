<?php

// namespace App\Http\Controllers;

// use App\Models\Post;
// use Illuminate\Http\Request;
// use Illuminate\Http\JsonResponse;
// use Illuminate\Support\Facades\Validator;

// class PostController extends Controller
// {
//     /**
//      * Get all posts
//      */
//     public function listPosts(): JsonResponse
//     {
//         if (!$request->user()->isAdmin()) {
//             return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
//         }
//         try {
//             $posts = Post::orderBy('created_at', 'desc')->get();
//             return response()->json($posts);
//         } catch (\Exception $e) {
//             \Log::error('Error fetching posts: ' . $e->getMessage());
//             return response()->json(['message' => 'Server error'], 500);
//         }
//     }

//     /**
//      * Get single post
//      */
//     public function viewPost(int $id): JsonResponse
//     {
//         try {
//             $post = Post::find($id);
            
//             if (!$post) {
//                 return response()->json(['message' => 'Post not found'], 404);
//             }

//             return response()->json($post);
//         } catch (\Exception $e) {
//             \Log::error('Error fetching post: ' . $e->getMessage());
//             return response()->json(['message' => 'Server error'], 500);
//         }
//     }

//     /**
//      * Create new post
//      */
//     public function createPost(Request $request): JsonResponse
//     {
//         if (!$request->user()->isAdmin()) {
//             return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
//         }
//         try {
//             $validator = Validator::make($request->all(), [
//                 'title' => 'required|string|max:255',
//                 'description' => 'required|string',
//                 'author' => 'required|string|max:255',
//                 'link' => 'required|url',
//                 'excerpt' => 'required|string',
//                 'published_at' => 'nullable|date'
//             ]);

//             if ($validator->fails()) {
//                 return response()->json([
//                     'message' => 'Validation failed',
//                     'errors' => $validator->errors()
//                 ], 422);
//             }

//             $post = Post::create($request->all());

//             return response()->json([
//                 'message' => 'Post created successfully',
//                 'post' => $post
//             ], 201);
//         } catch (\Exception $e) {
//             \Log::error('Error creating post: ' . $e->getMessage());
//             return response()->json(['message' => 'Server error'], 500);
//         }
//     }

//     /**
//      * Update post
//      */
//     public function updatePost(Request $request, int $id): JsonResponse
//     {
//         if (!$request->user()->isAdmin()) {
//             return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
//         }
//         try {
//             $post = Post::find($id);
            
//             if (!$post) {
//                 return response()->json(['message' => 'Post not found'], 404);
//             }

//             $validator = Validator::make($request->all(), [
//                 'title' => 'sometimes|string|max:255',
//                 'description' => 'sometimes|string',
//                 'author' => 'sometimes|string|max:255',
//                 'link' => 'sometimes|url',
//                 'excerpt' => 'sometimes|string',
//                 'published_at' => 'nullable|date'
//             ]);

//             if ($validator->fails()) {
//                 return response()->json([
//                     'message' => 'Validation failed',
//                     'errors' => $validator->errors()
//                 ], 422);
//             }

//             $post->update($request->all());

//             return response()->json([
//                 'message' => 'Post updated successfully',
//                 'post' => $post
//             ]);
//         } catch (\Exception $e) {
//             \Log::error('Error updating post: ' . $e->getMessage());
//             return response()->json(['message' => 'Server error'], 500);
//         }
//     }

//     /**
//      * Delete post
//      */
//     public function deletePost(int $id): JsonResponse
//     {
//         if (!$request->user()->isAdmin()) {
//             return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
//         }
//         try {
//             $post = Post::find($id);
            
//             if (!$post) {
//                 return response()->json(['message' => 'Post not found'], 404);
//             }

//             $post->delete();

//             return response()->json([
//                 'message' => 'Post deleted successfully'
//             ]);
//         } catch (\Exception $e) {
//             \Log::error('Error deleting post: ' . $e->getMessage());
//             return response()->json(['message' => 'Server error'], 500);
//         }
//     }
// }


namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class PostController extends Controller
{
    /**
     * Get all posts
     */

    /**
     * Get all posts
     */
    public function listPosts(Request $request): JsonResponse
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        try {
            $posts = Post::orderBy('created_at', 'desc')->get();
            return response()->json($posts);
        } catch (\Exception $e) {
            \Log::error('Error fetching posts: ' . $e->getMessage());
            return response()->json(['message' => 'Server error'], 500);
        }
    }

    /**
     * Get single post
     */
    public function viewPost(int $id): JsonResponse
    {
        try {
            $post = Post::find($id);
            
            if (!$post) {
                return response()->json(['message' => 'Post not found'], 404);
            }

            return response()->json($post);
        } catch (\Exception $e) {
            \Log::error('Error fetching post: ' . $e->getMessage());
            return response()->json(['message' => 'Server error'], 500);
        }
    }

    /**
     * Create new post
     */
    public function createPost(Request $request): JsonResponse
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        try {
            $validator = Validator::make($request->all(), [
                'title' => 'required|string|max:255',
                'description' => 'required|string',
                'author' => 'required|string|max:255',
                'link' => 'required|url',
                'published_at' => 'nullable|date'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $post = Post::create($request->all());

            return response()->json([
                'message' => 'Post created successfully',
                'post' => $post
            ], 201);
        } catch (\Exception $e) {
            \Log::error('Error creating post: ' . $e->getMessage());
            return response()->json(['message' => 'Server error'], 500);
        }
    }

    /**
     * Update post
     */
    public function updatePost(Request $request, int $id): JsonResponse
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        try {
            $post = Post::find($id);
            
            if (!$post) {
                return response()->json(['message' => 'Post not found'], 404);
            }

            $validator = Validator::make($request->all(), [
                'title' => 'sometimes|string|max:255',
                'description' => 'sometimes|string',
                'author' => 'sometimes|string|max:255',
                'link' => 'sometimes|url',
                'published_at' => 'nullable|date'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $post->update($request->all());

            return response()->json([
                'message' => 'Post updated successfully',
                'post' => $post
            ]);
        } catch (\Exception $e) {
            \Log::error('Error updating post: ' . $e->getMessage());
            return response()->json(['message' => 'Server error'], 500);
        }
    }

    /**
     * Delete post
     */
    public function deletePost(Request $request, int $id): JsonResponse
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        try {
            $post = Post::find($id);
            
            if (!$post) {
                return response()->json(['message' => 'Post not found'], 404);
            }

            $post->delete();

            return response()->json([
                'message' => 'Post deleted successfully'
            ]);
        } catch (\Exception $e) {
            \Log::error('Error deleting post: ' . $e->getMessage());
            return response()->json(['message' => 'Server error'], 500);
        }
    }

}
