<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;

class GalleryController extends Controller
{
    /**
     * Display paginated gallery items for public view.
     */
    public function index(Request $request)
    {
        $perPage = $request->get('per_page', 12);
        
        $galleries = Gallery::where('is_active', true)
            ->orderBy('sort_order', 'asc')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);

        $galleries->getCollection()->transform(function($gallery) {
            return [
                'id' => $gallery->id,
                'image' => $gallery->image,
                'image_url' => $gallery->image_url,
                'description' => $gallery->description,
                'views' => $gallery->views,
            ];
        });

        return response()->json([
            'current_page' => $galleries->currentPage(),
            'data' => $galleries->items(),
            'first_page_url' => $galleries->url(1),
            'from' => $galleries->firstItem(),
            'last_page' => $galleries->lastPage(),
            'last_page_url' => $galleries->url($galleries->lastPage()),
            'next_page_url' => $galleries->nextPageUrl(),
            'path' => $galleries->path(),
            'per_page' => $galleries->perPage(),
            'prev_page_url' => $galleries->previousPageUrl(),
            'to' => $galleries->lastItem(),
            'total' => $galleries->total(),
        ]);
    }

    /**
     * Increment view count when image is viewed
     */
    public function recordView($id)
    {
        $gallery = Gallery::find($id);
        
        if ($gallery) {
            $gallery->incrementViews();
            return response()->json(['success' => true]);
        }
        
        return response()->json(['success' => false], 404);
    }

    /**
     * Get all gallery items for admin (including inactive).
     */
    public function adminIndex(Request $request)
    {
        $perPage = $request->get('per_page', 20);
        
        $galleries = Gallery::orderBy('sort_order', 'asc')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);

        $galleries->getCollection()->transform(function($gallery) {
            return [
                'id' => $gallery->id,
                'image' => $gallery->image,
                'image_url' => $gallery->image_url,
                'description' => $gallery->description,
                'sort_order' => $gallery->sort_order,
                'is_active' => $gallery->is_active,
                'views' => $gallery->views,
                'created_at' => $gallery->created_at->format('Y-m-d H:i:s'),
            ];
        });

        return response()->json($galleries);
    }

    /**
     * Store a newly created gallery item.
     */
    public function store(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validator = Validator::make($request->all(), [
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'description' => 'nullable|string|max:500',
            'sort_order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $galleryData = $request->except(['image']);
        $galleryData['sort_order'] = $request->sort_order ?? 0;
        $galleryData['is_active'] = $request->has('is_active') ? $request->is_active : true;

        // Handle image upload - environment aware
        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $filename = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            
            try {
                $isLocal = app()->environment('local');
                
                // Use the gallery disk for both environments
                $disk = Storage::disk('gallery');
                
                // Ensure directory exists
                if (!$disk->exists('')) {
                    $disk->makeDirectory('');
                }
                
                // Store the image
                $path = $image->storeAs('', $filename, 'gallery');
                
                if ($path) {
                    // Store just the filename (path is handled by disk configuration)
                    $galleryData['image'] = $filename;
                    
                    Log::info('Gallery image uploaded', [
                        'environment' => $isLocal ? 'local' : 'production',
                        'filename' => $filename,
                        'path' => $path,
                        'disk_root' => config('filesystems.disks.gallery.root')
                    ]);
                }
            } catch (\Exception $e) {
                Log::error('Gallery image upload failed: ' . $e->getMessage());
                return response()->json(['error' => 'Image upload failed: ' . $e->getMessage()], 500);
            }
        }

        $gallery = Gallery::create($galleryData);

        return response()->json([
            'message' => 'Gallery item created successfully',
            'gallery' => [
                'id' => $gallery->id,
                'image' => $gallery->image,
                'image_url' => $gallery->image_url,
                'description' => $gallery->description,
                'sort_order' => $gallery->sort_order,
                'is_active' => $gallery->is_active,
            ]
        ], 201);
    }

    /**
     * Update the specified gallery item.
     */
    public function update(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $gallery = Gallery::find($id);

        if (!$gallery) {
            return response()->json(['message' => 'Gallery item not found'], 404);
        }

        $validator = Validator::make($request->all(), [
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'description' => 'nullable|string|max:500',
            'sort_order' => 'nullable|integer',
            'is_active' => 'nullable|boolean',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $galleryData = $request->except(['image', '_method']);

        if ($request->has('is_active')) {
            $galleryData['is_active'] = filter_var($request->is_active, FILTER_VALIDATE_BOOLEAN);
        }

        // Handle image upload
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($gallery->image) {
                $this->deleteOldImage($gallery->image);
            }
            
            $image = $request->file('image');
            $filename = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            
            try {
                // Use the gallery disk for both environments
                $disk = Storage::disk('gallery');
                
                // Ensure directory exists
                if (!$disk->exists('')) {
                    $disk->makeDirectory('');
                }
                
                // Store the image
                $path = $image->storeAs('', $filename, 'gallery');
                
                if ($path) {
                    // Store just the filename
                    $galleryData['image'] = $filename;
                }
            } catch (\Exception $e) {
                Log::error('Gallery image upload failed in update: ' . $e->getMessage());
                return response()->json(['error' => 'Image upload failed: ' . $e->getMessage()], 500);
            }
        }

        $gallery->update($galleryData);

        return response()->json([
            'message' => 'Gallery item updated successfully',
            'gallery' => [
                'id' => $gallery->id,
                'image' => $gallery->image,
                'image_url' => $gallery->image_url,
                'description' => $gallery->description,
                'sort_order' => $gallery->sort_order,
                'is_active' => $gallery->is_active,
            ]
        ]);
    }

    /**
     * Remove the specified gallery item.
     */
    public function destroy(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $gallery = Gallery::find($id);

        if (!$gallery) {
            return response()->json(['message' => 'Gallery item not found'], 404);
        }

        // Delete image file
        if ($gallery->image) {
            $this->deleteOldImage($gallery->image);
        }

        $gallery->delete();

        return response()->json(['message' => 'Gallery item deleted successfully']);
    }

    /**
     * Helper method to delete old image
     */
    private function deleteOldImage($filename)
    {
        try {
            $disk = Storage::disk('gallery');
            
            if ($disk->exists($filename)) {
                $disk->delete($filename);
                Log::info('Deleted old gallery image: ' . $filename);
            }
        } catch (\Exception $e) {
            Log::error('Failed to delete old gallery image: ' . $e->getMessage());
        }
    }

    /**
     * Update sort order for multiple items
     */
    public function updateOrder(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validator = Validator::make($request->all(), [
            'items' => 'required|array',
            'items.*.id' => 'required|exists:galleries,id',
            'items.*.sort_order' => 'required|integer',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        foreach ($request->items as $item) {
            Gallery::where('id', $item['id'])->update(['sort_order' => $item['sort_order']]);
        }

        return response()->json(['message' => 'Order updated successfully']);
    }
}