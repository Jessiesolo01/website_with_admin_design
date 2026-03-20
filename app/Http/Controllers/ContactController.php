<?php
namespace App\Http\Controllers;

use App\Models\ContactSubmission;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function submitContact(Request $request): JsonResponse
    {
        try {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|max:255',
                'phone' => 'required|string|max:20',
                'message' => 'required|string'
            ]);

            $contact = ContactSubmission::create($validated);

            return response()->json([
                'success' => true,
                'message' => 'Contact form submitted successfully!',
                'data' => $contact
            ], 201);

        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to save contact form: ' . $e->getMessage()
            ], 500);
        }
    }

    public function index(): JsonResponse
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $submissions = ContactSubmission::latest()->get();
        
        return response()->json([
            'success' => true,
            'data' => $submissions
        ]);
    }

    public function listContacts(Request $request)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $query = ContactSubmission::query();
        
        // Search functionality
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            
            $query->where(function($q) use ($search) {
                $q->where('name', 'LIKE', "%{$search}%")
                  ->orWhere('email', 'LIKE', "%{$search}%")
                  ->orWhere('phone', 'LIKE', "%{$search}%")
                  ->orWhere('message', 'LIKE', "%{$search}%")
                  ->orWhere('id', 'LIKE', "%{$search}%");
            });
        }
 
        
        // Order by latest first and paginate
        $contacts = $query->latest()->paginate(10);
        
        // Keep search parameters in pagination links
        $contacts->appends($request->all());
        
        return response()->json($contacts);
    }

    public function viewContact(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $contact = ContactSubmission::findOrFail($id);
        
        // // Mark as read when viewing
        // if (is_null($submission->read_at)) {
        //     $submission->update(['read_at' => now(), 'status' => 'read']);
        // }
        
        return response()->json($contact);
    }

    public function deleteContact(Request $request, $id)
    {
        if (!$request->user()->isAdmin()) {
            return response()->json(['message' => 'Unauthorized. Admin access required.'], 403);
        }
        $submission = ContactSubmission::findOrFail($id);
        $submission->delete();

        return response()->json(['message' => 'Contact deleted successfully']);
    }

}

