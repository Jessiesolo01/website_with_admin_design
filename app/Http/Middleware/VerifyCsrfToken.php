<?php

namespace App\Http\Middleware;
use Illuminate\Foundation\Http\Middleware\VerifyCsrfToken as Middleware;

class VerifyCsrfToken extends Middleware
{
    /**
     * The URIs that should be excluded from CSRF verification.
     *
     * @var array<int, string>
     */
    protected $except = [
        '/api/admin/login',
        '/api/admin/register',
        '/api/admin/forgot-password',
        '/api/admin/reset-password',
        '/api/admin/logout',
        // Add other API routes that don't need CSRF protection
    ];
}