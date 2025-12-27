<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Contact Form Submission</title>
</head>
<body>
    <h2>New Contact Form Message</h2>
    
    <p><strong>Name:</strong> {{ $formData['name'] }}</p>
    <p><strong>Email:</strong> {{ $formData['email'] }}</p>
    <p><strong>Message:</strong></p>
    <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #F90204;">
        {{ $formData['message'] }}
    </div>
    
    <br>
    <p><em>This message was sent from your website contact form.</em></p>
    <p><strong>Time:</strong> {{ now()->format('F j, Y \a\t g:i A') }}</p>
</body>
</html>