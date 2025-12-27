<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\URL;

class NewUserNotification extends Notification //implements ShouldQueue
{
    use Queueable;

    public $temporaryPassword;
    public $userName;

    /**
     * Create a new notification instance.
     */
    public function __construct($temporaryPassword, $userName)
    {
        $this->temporaryPassword = $temporaryPassword;
        $this->userName = $userName;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        // Generate a password reset token
        $token = \Illuminate\Support\Facades\Password::createToken($notifiable);
        
 $frontendUrl = 'http://localhost:8000';
        $resetUrl = $frontendUrl . '/admin/reset-password?token=' . $token . '&email=' . urlencode($notifiable->email);
        $appName = config('app.name', 'Dolamichest');

        \Log::info('Sending account creation email', [
        'frontend_url' => $frontendUrl,
        'reset_url' => $resetUrl
         ]);

    //     return (new MailMessage)
    //         ->subject('Your New Account Has Been Created')
    //         ->greeting('Hello ' . $this->userName . '!')
    //         ->line('Your account has been successfully created.')
    //         ->line('Here are your login details:')
    //         ->line('**Email:** ' . $notifiable->email)
    //         ->line('**Temporary Password:** ' . $this->temporaryPassword)
    //         ->action('Set Your New Password', $resetUrl)
    //         ->line('Please use the temporary password above to log in and set your new password immediately.')
    //         ->line('This temporary password will expire in 24 hours.')
    //         ->line('If you did not request this account, please contact support.');
    // }

    return (new MailMessage)
            ->from(config('mail.from.address'), config('mail.from.name'))
            ->subject("Reset Your Password - {$appName}")
            ->markdown('emails.new-user', [ // We'll create this view
                'resetUrl' => $resetUrl,
                'notifiable' => $notifiable,
                'appName' => $appName,
                'temporaryPassword' => $this->temporaryPassword,
                'frontendUrl' => $frontendUrl,
                'userName' => $this->userName

            ]);
        }
    

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}