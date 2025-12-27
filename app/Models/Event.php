<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class Event extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'short_description',
        'description',
        'start_date',
        'end_date',
        'location',
        'featured_image',
        'event_fee',
        'available_slots',
        'details',
        'user_id',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'start_date' => 'datetime',
        'end_date' => 'datetime',
        'event_fee' => 'decimal:2',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user that created the event.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope for upcoming events
     */
    public function scopeUpcoming($query)
    {
        return $query->where('start_date', '>=', now());
    }

    /**
     * Scope for past events
     */
    public function scopePast($query)
    {
        return $query->where('end_date', '<', now());
    }

    /**
     * Scope for current events (ongoing)
     */
    public function scopeCurrent($query)
    {
        return $query->where('start_date', '<=', now())
                    ->where('end_date', '>=', now());
    }

    /**
     * Scope for free events
     */
    public function scopeFree($query)
    {
        return $query->whereNull('event_fee')->orWhere('event_fee', 0);
    }

    /**
     * Scope for paid events
     */
    public function scopePaid($query)
    {
        return $query->where('event_fee', '>', 0);
    }

    /**
     * Check if event is upcoming
     */
    public function isUpcoming(): bool
    {
        return $this->start_date?->isFuture() ?? false;
    }

    /**
     * Check if event is ongoing
     */
    public function isOngoing(): bool
    {
        $now = now();
        return $this->start_date <= $now && $this->end_date >= $now;
    }

    /**
     * Check if event is past
     */
    public function isPast(): bool
    {
        return $this->end_date?->isPast() ?? false;
    }

    /**
     * Check if event is free
     */
    public function isFree(): bool
    {
        return $this->event_fee === null || $this->event_fee == 0;
    }

    /**
     * Get formatted event fee
     */
    public function getFormattedFeeAttribute(): string
    {
        return $this->isFree() ? 'Free' : '₦' . number_format($this->event_fee, 2);
    }

    /**
     * Get available spots (if capacity is set)
     */
    public function getAvailableSpotsAttribute(): ?int
    {
        return $this->available_slots;
    }

    /**
     * Check if event has available spots
     */
    public function hasAvailableSpots(): bool
    {
        return $this->available_slots === null || $this->available_slots > 0;
    }

    /**
     * Get event duration in hours
     */
    public function getDurationInHoursAttribute(): ?float
    {
        if (!$this->start_date || !$this->end_date) {
            return null;
        }

        return $this->start_date->diffInHours($this->end_date);
    }

    /**
     * Get short description (fallback to excerpt from description)
     */
    public function getShortDescriptionAttribute($value): string
    {
        if ($value) {
            return $value;
        }

        // Fallback: take first 150 characters from description
        return Str::limit(strip_tags($this->description), 150);
    }

    /**
     * Get featured image URL
     */
    public function getFeaturedImageUrlAttribute(): ?string
    {
        if (!$this->featured_image) {
            return null;
        }

        // Check if it's already a full URL
        if (filter_var($this->featured_image, FILTER_VALIDATE_URL)) {
            return $this->featured_image;
        }

        // Return storage URL
        return asset('storage/' . $this->featured_image);
    }
}