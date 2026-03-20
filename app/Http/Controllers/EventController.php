<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class EventController extends Controller
{
    public function listEvents()
    {
        $events = Event::with('user')
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($events);
    }

    public function listEventsWithPagination(Request $request)
{
    try {
        // Get query parameters
        $search = $request->get('search', '');
        $filter = $request->get('filter', 'all');
        $perPage = $request->get('per_page', 9);
        
        // Start query
        $query = Event::with('user');
        
        // Apply search
        if ($search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('short_description', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }
        
        // Apply filter
        if ($filter === 'upcoming') {
            $query->where(function($q) {
                $q->where('end_date', '>=', now())
                  ->orWhereNull('end_date');
            });
        } elseif ($filter === 'past') {
            $query->where('end_date', '<', now());
        }
        // 'all' shows all events
        
        // Order by created_at desc, then by start_date for upcoming events
        // if ($filter === 'upcoming') {
        $query->orderBy('start_date', 'desc');
        // } else {
        //     $query->orderBy('created_at', 'desc');
        // }
        
        // Paginate results
        $paginatedEvents = $query->paginate($perPage);
        
        // Log for debugging
        \Log::info('Events fetched:', [
            'filter' => $filter,
            'search' => $search,
            'total' => $paginatedEvents->total(),
            'current_page' => $paginatedEvents->currentPage()
        ]);
        
        return response()->json([
            'events' => $paginatedEvents->items(),
            'currentPage' => $paginatedEvents->currentPage(),
            'totalPages' => $paginatedEvents->lastPage(),
            'totalEvents' => $paginatedEvents->total(),
            'hasMorePages' => $paginatedEvents->hasMorePages()
        ]);
        
    } catch (\Exception $e) {
        \Log::error('Error fetching events:', ['error' => $e->getMessage()]);
        
        return response()->json([
            'error' => 'Failed to fetch events',
            'message' => $e->getMessage(),
            'events' => [],
            'currentPage' => 1,
            'totalPages' => 1,
            'totalEvents' => 0,
            'hasMorePages' => false
        ], 500);
    }
}

    public function createEvent(Request $request)
{
    // Check if user is admin
    if (!$request->user()->isAdmin()) {
        return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
    }

    $validator = Validator::make($request->all(), [
        'title' => 'required|string|max:255',
        'short_description' => 'required|string|max:500',
        'description' => 'required|string',
        'start_date' => 'required|date',
        'end_date' => 'required|date|after:start_date',
        'location' => 'required|string|max:255',
        'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        'event_fee' => 'nullable|numeric|min:0',
        'available_slots' => 'nullable|integer|min:1',
        'details' => 'required|string',
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    $eventData = $request->all();
    $eventData['user_id'] = $request->user()->id;

    // Handle image upload
    if ($request->hasFile('featured_image')) {
        $image = $request->file('featured_image');
        $filename = time() . '_' . $image->getClientOriginalName();
        
        try {
            // Determine environment
            $isLocal = app()->environment('local');
            
            if ($isLocal) {
                // LOCAL: Store in public disk with events subfolder
                $path = $image->storeAs('events', $filename, 'public');
                if ($path) {
                    $eventData['featured_image'] = 'events/' . $filename;
                }
            } else {
                // PRODUCTION: Store directly in cpanel_images root (no events subfolder)
                $disk = Storage::disk('cpanel_images');
                
                // Ensure the directory exists (just in case)
                if (!$disk->exists('')) {
                    $disk->makeDirectory('');
                }
                
                // Store directly in root (not in events subfolder)
                $path = $image->storeAs('', $filename, 'cpanel_images');
                
                if ($path) {
                    // Store only the filename (no path)
                    $eventData['featured_image'] = $filename;
                }
            }
        } catch (\Exception $e) {
            \Log::error('Image upload failed: ' . $e->getMessage());
            return response()->json(['error' => 'Image upload failed: ' . $e->getMessage()], 500);
        }
    }

    $event = Event::create($eventData);
    
    // Generate image URL for response
    $response = $event->toArray();
    if ($event->featured_image) {
        $response['image_url'] = $this->getImageUrl($event->featured_image);
    }
    
    return response()->json($response, 201);
}

/**
 * Helper method to get full image URL
 */
private function getImageUrl($imagePath)
{
    if (!$imagePath) {
        return null;
    }
    
    $isLocal = app()->environment('local');
    
    if ($isLocal) {
        return asset('storage/' . $imagePath);
    } else {
        // Production: direct URL to event_creation_images folder
        return config('filesystems.disks.cpanel_images.url') . '/' . basename($imagePath);
    }
}


public function getEvent(Request $request, $id) // Add int type-hint
{
    // if (!$request->user()->isAdmin()) {
    //     return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
    // }
    try {
        $event = Event::with(['user' => function ($query) {
            $query->select('id', 'name', 'email'); // Only select needed fields
        }])->find($id);

        if (!$event) {
            return response()->json(['message' => 'Event not found'], 404);
        }

        return response()->json($event);
    } catch (\Exception $e) {
        \Log::error('Error fetching event: ' . $e->getMessage());
        return response()->json(['message' => 'Server error: ' . $e->getMessage()], 500);
    }
}
    

public function updateEvent(Request $request, $id)
{
    if (!$request->user()->isAdmin()) {
        return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
    }
    
    $event = Event::find($id);

    if (!$event) {
        return response()->json(['message' => 'Event not found'], 404);
    }

    $validator = Validator::make($request->all(), [
        'title' => 'sometimes|required|string|max:255',
        'short_description' => 'sometimes|required|string|max:500',
        'description' => 'sometimes|required|string',
        'start_date' => 'sometimes|required|date',
        'end_date' => 'sometimes|required|date|after:start_date',
        'location' => 'sometimes|required|string|max:255',
        'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        'event_fee' => 'nullable|numeric|min:0',
        'available_slots' => 'nullable|integer|min:1',
        'details' => 'sometimes|required|string',
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    $eventData = $request->except(['featured_image', '_method']);

    // Handle image upload
    if ($request->hasFile('featured_image')) {
        $image = $request->file('featured_image');
        $filename = time() . '_' . $image->getClientOriginalName();
        
        try {
            // Delete old image if exists
            if ($event->featured_image) {
                $this->deleteOldImage($event->featured_image);
            }
            
            // Determine environment
            $isLocal = app()->environment('local');
            
            if ($isLocal) {
                // LOCAL: Store in public disk with events subfolder
                $path = $image->storeAs('events', $filename, 'public');
                if ($path) {
                    $eventData['featured_image'] = 'events/' . $filename;
                }
            } else {
                // PRODUCTION: Store directly in cpanel_images root
                $disk = Storage::disk('cpanel_images');
                
                // Ensure the directory exists
                if (!$disk->exists('')) {
                    $disk->makeDirectory('');
                }
                
                // Store directly in root
                $path = $image->storeAs('', $filename, 'cpanel_images');
                
                if ($path) {
                    // Store only the filename (no path)
                    $eventData['featured_image'] = $filename;
                }
            }
        } catch (\Exception $e) {
            \Log::error('Image upload failed in update: ' . $e->getMessage());
            return response()->json(['error' => 'Image upload failed: ' . $e->getMessage()], 500);
        }
    }

    $event->update($eventData);

    // Generate image URL for response
    $response = $event->toArray();
    if ($event->featured_image) {
        $response['image_url'] = $this->getImageUrl($event->featured_image);
    }

    return response()->json($response);
}

/**
 * Helper method to delete old image based on environment
 */
private function deleteOldImage($imagePath)
{
    try {
        $isLocal = app()->environment('local');
        
        if ($isLocal) {
            // Local: delete from public disk
            // The path might be 'events/filename.jpg' or just 'filename.jpg'
            Storage::disk('public')->delete($imagePath);
        } else {
            // Production: delete from cpanel_images disk
            // Just the filename
            Storage::disk('cpanel_images')->delete($imagePath);
        }
    } catch (\Exception $e) {
        \Log::error('Failed to delete old image: ' . $e->getMessage());
        // Don't throw exception, just log it
    }
}


    public function deleteEvent(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $event = Event::find($id);

        if (!$event) {
            return response()->json(['message' => 'Event not found'], 404);
        }

        // // Check if user is admin and owns the event
        // if (!$request->user()->isAdmin() || $event->user_id !== $request->user()->id) {
        //     return response()->json(['message' => 'Unauthorized'], 403);
        // }

        // Delete associated image
        if ($event->featured_image) {
            Storage::disk('public')->delete($event->featured_image);
        }

        $event->delete();

        return response()->json(['message' => 'Event deleted successfully']);
    }

    // Additional methods
    public function upcomingEvents()
    {
        $events = Event::with('user')
            ->upcoming()
            ->orderBy('start_date', 'asc')
            ->get();

        return response()->json($events);
    }

    public function pastEvents()
    {
        $events = Event::with('user')
            ->past()
            ->orderBy('start_date', 'desc')
            ->get();

        return response()->json($events);
    }

    public function freeEvents()
    {
        $events = Event::with('user')
            ->free()
            ->upcoming()
            ->orderBy('start_date', 'asc')
            ->get();

        return response()->json($events);
    }

public function dashboardStats(Request $request)
{
    try {
        $user = $request->user();
        
        // ✅ FIXED: Use the correct date field names from your database
        $totalEvents = Event::count();
        $upcomingEvents = Event::where('start_date', '>=', now())->count();
        $pastEvents = Event::where('end_date', '<', now())->count();
        
        $recentEvents = Event::orderBy('created_at', 'desc')
            ->take(5)
            ->get(['id', 'title', 'start_date', 'created_at']); // ✅ FIXED: Use start_date

        return response()->json([
            'stats' => [
                'totalEvents' => $totalEvents,
                'upcomingEvents' => $upcomingEvents,
                'pastEvents' => $pastEvents,
            ],
            'recentEvents' => $recentEvents
        ]);
        
    } catch (\Exception $e) {
        \Log::error('Dashboard stats error: ' . $e->getMessage());
        return response()->json([
            'stats' => [
                'totalEvents' => 0,
                'upcomingEvents' => 0,
                'pastEvents' => 0,
            ],
            'recentEvents' => []
        ], 500);
    }
}
}