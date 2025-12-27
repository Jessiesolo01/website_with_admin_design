<?php

// namespace App\Notifications;

// use Illuminate\Notifications\Notification;
// use Illuminate\Notifications\Messages\MailMessage;

// class ResetPasswordNotification extends Notification
// {
//     public $token;

//     public function __construct($token)
//     {
//         $this->token = $token;
//     }

//     public function via($notifiable)
//     {
//         return ['mail'];
//     }

//     public function toMail($notifiable)
//     {
//         $resetUrl = url(route('/api/admin/reset-password', [
//             'token' => $this->token,
//             'email' => $notifiable->getEmailForPasswordReset(),
//         ], false));

//         return (new MailMessage)
//             ->subject('Reset Your Password - ' . config('app.name'))
//             ->line('You are receiving this email because we received a password reset request for your account.')
//             ->action('Reset Password', $resetUrl)
//             ->line('This password reset link will expire in 1 hour.')
//             ->line('If you did not request a password reset, no further action is required.');
//     }
// }


// namespace App\Notifications;

// use Illuminate\Notifications\Notification;
// use Illuminate\Notifications\Messages\MailMessage;

// class ResetPasswordNotification extends Notification
// {
//     public $token;

//     public function __construct($token)
//     {
//         $this->token = $token;
//     }

//     public function via($notifiable)
//     {
//         return ['mail'];
//     }

//     public function toMail($notifiable)
//     {
//         // Create a URL that points to your frontend reset page
//         $frontendUrl = config('app.frontend_url', 'http://127.0.0.1:8000');
//         $resetUrl = $frontendUrl . '/api/admin/reset-password?token=' . $this->token . '&email=' . urlencode($notifiable->email);

//         return (new MailMessage)
//             ->subject('Reset Your Password - ' . config('app.name'))
//             ->line('You are receiving this email because we received a password reset request for your account.')
//             ->action('Reset Password', $resetUrl)
//             ->line('This password reset link will expire in 1 hour.')
//             ->line('If you did not request a password reset, no further action is required.');
//     }
// }


namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ResetPasswordNotification extends Notification //implements ShouldQueue
{
    use Queueable;

    public $token;

    public function __construct($token)
    {
        $this->token = $token;
    }

    public function via($notifiable)
    {
        return ['mail'];
    }

    public function toMail($notifiable)
    {
        // $frontendUrl = config('app.frontend_url', 'http://localhost:8000');
        // $resetUrl = $frontendUrl . '/admin/reset-password?token=' . $this->token . '&email=' . urlencode($notifiable->email);

        $frontendUrl = 'http://localhost:8000';
        $resetUrl = $frontendUrl . '/admin/reset-password?token=' . $this->token . '&email=' . urlencode($notifiable->email);
        $appName = config('app.name', 'Dolamichest');

        \Log::info('Sending password reset email', [
        'frontend_url' => $frontendUrl,
        'reset_url' => $resetUrl
         ]);

        return (new MailMessage)
            ->from(config('mail.from.address'), config('mail.from.name'))
            ->subject("Reset Your Password - {$appName}")
            ->markdown('emails.password-reset', [ // We'll create this view
                'resetUrl' => $resetUrl,
                'user' => $notifiable,
                'appName' => $appName
            ]);
    }
}


// namespace App\Notifications;

// use Illuminate\Bus\Queueable;
// use Illuminate\Contracts\Queue\ShouldQueue;
// use Illuminate\Notifications\Messages\MailMessage;
// use Illuminate\Notifications\Notification;
// use Illuminate\Support\Facades\Log;

// class ResetPasswordNotification extends Notification implements ShouldQueue
// {
//     use Queueable;

//     public $token;

//     public function __construct($token)
//     {
//         $this->token = $token;
//     }

//     public function via($notifiable)
//     {
//         return ['mail'];
//     }

//     public function toMail($notifiable)
//     {
//         Log::info('Creating password reset email', [
//             'user_id' => $notifiable->id,
//             'email' => $notifiable->email
//         ]);

//         // ✅ Point to your React frontend, NOT Laravel backend
//         $frontendUrl = config('app.frontend_url', 'http://localhost:3000');
//         $resetUrl = $frontendUrl . '/admin/reset-password?token=' . $this->token . '&email=' . urlencode($notifiable->email);
        
//         $appName = config('app.name', 'Dolamichest');

//         Log::info('Password reset URL generated', ['reset_url' => $resetUrl]);

//         try {
//             return (new MailMessage)
//                 ->from(config('mail.from.address'), config('mail.from.name'))
//                 ->subject("Reset Your Password - {$appName}")
//                 ->line("Hello!")
//                 ->line("You are receiving this email because we received a password reset request for your account.")
//                 ->action('Reset Password', $resetUrl)
//                 ->line("This password reset link will expire in 1 hour.")
//                 ->line("If you did not request a password reset, no further action is required.")
//                 ->salutation("Regards, {$appName}");
                
//         } catch (\Exception $e) {
//             Log::error('Error creating mail message: ' . $e->getMessage());
//             throw $e;
//         }
//     }
// }