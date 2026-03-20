<?php


namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Validator;

class PostController extends Controller
{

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


     public function listPublicPosts(Request $request): JsonResponse
    {
        try {
            $posts = Post::orderBy('created_at', 'desc')->get();
            return response()->json($posts);
        } catch (\Exception $e) {
            \Log::error('Error fetching posts: ' . $e->getMessage());
            return response()->json(['message' => 'Server error'], 500);
        }
    }


    public function listPublicPostsWithPagination(Request $request): JsonResponse
    {
        try {
            // Get query parameters
            $search = $request->get('search', '');
            $perPage = $request->get('per_page', 9);
            
            // Start query
            $query = Post::orderBy('created_at', 'desc');
            
            // Apply search if provided
            if ($search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('author', 'like', "%{$search}%");
                });
            }
            
            // Paginate results
            $paginatedPosts = $query->paginate($perPage);
            
            \Log::info('Posts fetched:', [
                'search' => $search,
                'total' => $paginatedPosts->total(),
                'current_page' => $paginatedPosts->currentPage()
            ]);
            
            return response()->json([
                'posts' => $paginatedPosts->items(),
                'currentPage' => $paginatedPosts->currentPage(),
                'totalPages' => $paginatedPosts->lastPage(),
                'totalPosts' => $paginatedPosts->total(),
                'hasMorePages' => $paginatedPosts->hasMorePages()
            ]);
            
        } catch (\Exception $e) {
            \Log::error('Error fetching posts:', ['error' => $e->getMessage()]);
            
            return response()->json([
                'error' => 'Failed to fetch posts',
                'message' => $e->getMessage(),
                'posts' => [],
                'currentPage' => 1,
                'totalPages' => 1,
                'totalPosts' => 0,
                'hasMorePages' => false
            ], 500);
        }
    }

    public function viewPost(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $post = Post::findOrFail($id);
        
        // // Mark as read when viewing
        // if (is_null($submission->read_at)) {
        //     $submission->update(['read_at' => now(), 'status' => 'read']);
        // }
        
        return response()->json($post);
    }

    public function deletePost(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $post = Post::findOrFail($id);
        $post->delete();

        return response()->json(['message' => 'Post deleted successfully']);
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

}
