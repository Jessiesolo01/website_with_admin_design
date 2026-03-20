<?php
// app/Models/Gallery.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Gallery extends Model
{
    use HasFactory;

    protected $fillable = [
        'image',
        'description',
        'sort_order',
        'is_active',
        'views'
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sort_order' => 'integer',
        'views' => 'integer'
    ];

    // Accessor for image URL
    public function getImageUrlAttribute()
    {
        if (!$this->image) {
            return null;
        }

        $isLocal = app()->environment('local');
        $filename = basename($this->image);

        if ($isLocal) {
            // Local: /storage/gallery/filename.jpg
            return asset('storage/gallery/' . $filename);
        } else {
            // Production: https://www.dolamichest.com/gallery/filename.jpg
            return config('filesystems.disks.gallery.url') . '/' . $filename;
        }
    }

    // Increment views
    public function incrementViews()
    {
        $this->increment('views');
    }
}