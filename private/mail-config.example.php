<?php
/**
 * TEMPLATE – copy this file to private/mail-config.php (or, better, one folder above
 * the website folder as johnbuilders-mail-config.php) and fill in the App Password.
 * The real file is listed in .gitignore and must never be committed.
 *
 * Gmail App Password: Google Account -> Security -> 2-Step Verification ON ->
 * https://myaccount.google.com/apppasswords -> create "John Builders website".
 */
return [
    'smtp_host'   => 'smtp.gmail.com',
    'smtp_port'   => 587,          // 587 + 'tls' (STARTTLS), or 465 + 'ssl'
    'smtp_secure' => 'tls',
    'smtp_user'   => 'your-gmail-address@gmail.com',
    'smtp_pass'   => 'PUT-YOUR-16-LETTER-APP-PASSWORD-HERE',
    'mail_to'     => 'where-enquiries-go@example.com',
    'max_per_hour'=> 5,
    'allowed_hosts' => ['johnbuilders.com', 'www.johnbuilders.com', 'localhost', '127.0.0.1'],
];
