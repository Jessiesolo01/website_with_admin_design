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
            ->orderBy('created_at', 'asc')
            ->get();

        return response()->json($events);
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
            $eventData['featured_image'] = $request->file('featured_image')->store('events', 'public');
        }

        $event = Event::create($eventData);

        return response()->json($event, 201);
    }

    // public function getEvent($id)
    // {
    //     $event = Event::with('user')->find($id);

    //     if (!$event) {
    //         return response()->json(['message' => 'Event not found'], 404);
    //     }

    //     return response()->json($event);
    // }

//     public function getEvent($id)
// {
//     // Try without the user relationship first
//     $event = Event::find($id);

//     if (!$event) {
//         return response()->json(['message' => 'Event not found'], 404);
//     }

//     return response()->json($event);
// }



// public function getEvent($id)
// {
//     try {
//         // Simple query without relationships first
//         $event = Event::select([
//             'id',
//             'title', 
//             'short_description',
//             'description',
//             'start_date',
//             'end_date', 
//             'location',
//             'featured_image',
//             'event_fee',
//             'available_slots',
//             'details',
//             'user_id',
//             'created_at',
//             'updated_at'
//         ])->find($id);

//         if (!$event) {
//             return response()->json(['message' => 'Event not found'], 404);
//         }

//         return response()->json($event);
//     } catch (\Exception $e) {
//         \Log::error('Error fetching event: ' . $e->getMessage());
//         return response()->json(['message' => 'Server error: ' . $e->getMessage()], 500);
//     }
// }

// public function getEvent($id)
// {
//     try {
//         // Convert id to integer and validate
//         $eventId = (int) $id;
//         if ($eventId <= 0) {
//             return response()->json(['message' => 'Invalid event ID'], 400);
//         }

//         // Get event with user relationship
//         $event = Event::with(['user' => function($query) {
//             $query->select(['id', 'name', 'email']); // Only select needed user fields
//         }])->select([
//             'id',
//             'title', 
//             'short_description',
//             'description',
//             'start_date',
//             'end_date', 
//             'location',
//             'featured_image',
//             'event_fee',
//             'available_slots',
//             'details',
//             'user_id',
//             'created_at',
//             'updated_at'
//         ])->find($eventId);

//         if (!$event) {
//             return response()->json(['message' => 'Event not found'], 404);
//         }

//         return response()->json($event);
//     } catch (\Exception $e) {
//         \Log::error('Error fetching event: ' . $e->getMessage());
//         return response()->json(['message' => 'Server error: ' . $e->getMessage()], 500);
//     }
// }

public function getEvent(int $id) // Add int type-hint
{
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

        // Check if user is admin and owns the event
        // if (!$request->user()->isAdmin() || $event->user_id !== $request->user()->id) {
        //     return response()->json(['message' => 'Unauthorized'], 403);
        // }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|string|max:255',
            'short_description' => 'sometimes|string|max:500',
            'description' => 'sometimes|string',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after:start_date',
            'location' => 'sometimes|string|max:255',
            'featured_image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'event_fee' => 'nullable|numeric|min:0',
            'available_slots' => 'nullable|integer|min:1',
            'details' => 'sometimes|string',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $eventData = $request->all();

        // Handle image upload
        if ($request->hasFile('featured_image')) {
            // Delete old image
            if ($event->featured_image) {
                Storage::disk('public')->delete($event->featured_image);
            }
            $eventData['featured_image'] = $request->file('featured_image')->store('events', 'public');
        }

        $event->update($eventData);

        return response()->json($event);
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

//     public function dashboardStats(Request $request)
// {
//     try {
//         $user = $request->user();
        
//         $totalEvents = Event::count();
//         $upcomingEvents = Event::where('date', '>=', now())->count();
//         $pastEvents = Event::where('date', '<', now())->count();
        
//         $recentEvents = Event::orderBy('created_at', 'desc')
//             ->take(5)
//             ->get(['id', 'title', 'date', 'created_at']);

//         return response()->json([
//             'stats' => [
//                 'totalEvents' => $totalEvents,
//                 'upcomingEvents' => $upcomingEvents,
//                 'pastEvents' => $pastEvents,
//             ],
//             'recentEvents' => $recentEvents
//         ]);
        
//     } catch (\Exception $e) {
//         \Log::error('Dashboard stats error: ' . $e->getMessage());
//         return response()->json([
//             'stats' => [
//                 'totalEvents' => 0,
//                 'upcomingEvents' => 0,
//                 'pastEvents' => 0,
//             ],
//             'recentEvents' => []
//         ]);
//     }
// }

// In EventController.php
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