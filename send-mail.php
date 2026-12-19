<?php
/**
 * John Builders – contact form mailer
 * Receives the enquiry form (POST, from this site only) and sends it by Gmail SMTP
 * using a Gmail App Password. The password is NOT in this file: it is read from
 * the same .env settings the Vercel function uses (SMTP_USER, SMTP_PASS, MAIL_TO …).
 * Where .env is looked for, first match wins per setting:
 *   1. real server environment variables (e.g. set in cPanel / Apache SetEnv)
 *   2. ../.env  – one folder ABOVE the website folder (best on live hosting)
 *   3. ./.env   – website folder (blocked from the web by .htaccess)
 * Returns JSON: {"ok":true} or {"ok":false,"error":"<code>"}.
 */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $data): void {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

/* ---------- 1. Load configuration from .env ---------- */
/** Parses KEY=VALUE lines (# comments, optional quotes). Does not touch the process environment. */
function read_env_file(string $file): array {
    $vars = [];
    if (!is_file($file) || !is_readable($file)) return $vars;
    foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#') continue;
        if (str_starts_with($line, 'export ')) $line = substr($line, 7);
        $eq = strpos($line, '=');
        if ($eq === false) continue;
        $key = trim(substr($line, 0, $eq));
        $val = trim(substr($line, $eq + 1));
        if (strlen($val) >= 2 && ($val[0] === '"' || $val[0] === "'") && $val[-1] === $val[0]) {
            $val = substr($val, 1, -1);
        } else {
            $val = trim(preg_replace('/\s+#.*$/', '', $val) ?? $val);   // strip inline comment
        }
        if (preg_match('/^[A-Z][A-Z0-9_]*$/', $key)) $vars[$key] = $val;
    }
    return $vars;
}
$envFile = read_env_file(dirname(__DIR__) . '/.env') + read_env_file(__DIR__ . '/.env');
$env = function (string $key, string $default = '') use ($envFile): string {
    $v = getenv($key);
    if ($v !== false && $v !== '') return (string)$v;
    return isset($envFile[$key]) && $envFile[$key] !== '' ? $envFile[$key] : $default;
};

$cfg = [
    'smtp_host'     => $env('SMTP_HOST', 'smtp.gmail.com'),
    'smtp_port'     => (int)$env('SMTP_PORT', '587'),
    'smtp_secure'   => $env('SMTP_SECURE', 'tls'),
    'smtp_user'     => $env('SMTP_USER'),
    'smtp_pass'     => $env('SMTP_PASS'),
    'mail_to'       => $env('MAIL_TO'),
    'max_per_hour'  => (int)$env('MAX_PER_HOUR', '5'),
    'allowed_hosts' => array_values(array_filter(array_map(
        fn($h) => strtolower(trim($h)),
        explode(',', $env('ALLOWED_HOSTS', 'johnbuilders.com,www.johnbuilders.com,localhost,127.0.0.1'))
    ))),
];
if ($cfg['mail_to'] === '') $cfg['mail_to'] = $cfg['smtp_user'];
if ($cfg['smtp_user'] === '' || $cfg['smtp_pass'] === '' || str_starts_with($cfg['smtp_pass'], 'PUT-')) {
    reply(503, ['ok' => false, 'error' => 'not_configured']);
}

/* ---------- 2. Only POST, only from our own pages ---------- */
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'error' => 'method']);
}
$allowedHosts = $cfg['allowed_hosts'] ?? ['johnbuilders.com', 'www.johnbuilders.com', 'localhost', '127.0.0.1'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
if ($originHost === '' || !in_array($originHost, $allowedHosts, true)) {
    reply(403, ['ok' => false, 'error' => 'origin']);
}

/* ---------- 3. Spam protection ---------- */
// Honeypot: a hidden field real visitors never fill in. Pretend success to bots.
if (trim((string)($_POST['website'] ?? '')) !== '') {
    reply(200, ['ok' => true]);
}
// Rate limit: max N messages per IP per hour (stored in the system temp folder).
$limit = (int)($cfg['max_per_hour'] ?? 5);
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/jb_mail_' . hash('sha256', $ip . '|jb');
$now = time();
$times = [];
if (is_file($rateFile)) {
    $times = array_filter(array_map('intval', explode(',', (string)file_get_contents($rateFile))), fn($t) => $t > $now - 3600);
}
if (count($times) >= $limit) {
    reply(429, ['ok' => false, 'error' => 'rate_limit']);
}

/* ---------- 4. Validate input ---------- */
function field(string $key, int $max): string {
    $v = trim((string)($_POST[$key] ?? ''));
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    $v = preg_replace('/[^\P{C}\n]/u', '', $v) ?? '';   // drop control characters except newline
    return mb_substr($v, 0, $max);
}
function oneLine(string $v): string { return trim(preg_replace('/\s+/u', ' ', $v) ?? ''); }

$name    = oneLine(field('name', 80));
$phone   = oneLine(field('phone', 20));
$place   = oneLine(field('place', 80));
$service = oneLine(field('service', 80));
$message = field('message', 2000);
$lang    = field('lang', 2) === 'ta' ? 'ta' : 'en';

$digits = preg_replace('/\D/', '', $phone) ?? '';
if ($name === '' || strlen($digits) < 10 || strlen($digits) > 13 || !preg_match('/^[0-9+\-\s()]+$/', $phone)) {
    reply(422, ['ok' => false, 'error' => 'invalid']);
}

/* ---------- 5. Build the email ---------- */
$to      = (string)($cfg['mail_to'] ?? $cfg['smtp_user']);
$from    = (string)$cfg['smtp_user'];
$subject = 'New website enquiry – ' . $name;
$lines = [
    'New enquiry from the John Builders website',
    '',
    'Name:     ' . $name,
    'Phone:    ' . $phone,
    'Place:    ' . ($place !== '' ? $place : '-'),
    'Service:  ' . ($service !== '' ? $service : '-'),
    'Language: ' . ($lang === 'ta' ? 'Tamil' : 'English'),
    '',
    'Message:',
    $message !== '' ? $message : '-',
    '',
    '--',
    'Sent ' . gmdate('Y-m-d H:i') . ' UTC from ' . $originHost,
    'Reply by phone or WhatsApp: ' . $phone,
];
$body = implode("\r\n", $lines);

$encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$encName    = '=?UTF-8?B?' . base64_encode('John Builders Website') . '?=';
$headers = [
    'Date: ' . date('r'),
    'From: ' . $encName . ' <' . $from . '>',
    'To: <' . $to . '>',
    'Subject: ' . $encSubject,
    'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . (explode('@', $from)[1] ?? 'localhost') . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
];
$data = implode("\r\n", $headers) . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body), 76, "\r\n"));

/* ---------- 6. Send by SMTP ---------- */
try {
    smtp_send($cfg, $from, $to, $data);
} catch (Throwable $e) {
    error_log('[John Builders mail] ' . $e->getMessage());   // detail goes to the server log only
    reply(502, ['ok' => false, 'error' => 'send_failed']);
}

$times[] = $now;
@file_put_contents($rateFile, implode(',', $times), LOCK_EX);
reply(200, ['ok' => true]);

/**
 * Minimal SMTP client: implicit TLS (port 465, Gmail default) or STARTTLS (port 587).
 * 'secure' => 'none' exists only for local testing against a fake server.
 */
function smtp_send(array $cfg, string $from, string $to, string $data): void {
    $host   = (string)($cfg['smtp_host'] ?? 'smtp.gmail.com');
    $port   = (int)($cfg['smtp_port'] ?? 465);
    $secure = (string)($cfg['smtp_secure'] ?? 'ssl');
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'peer_name' => $host]]);
    // Connect over IPv4: many networks/hosts resolve smtp.gmail.com to IPv6 but cannot route it,
    // which makes the connection hang. The certificate is still checked against $host (peer_name).
    $target = gethostbyname($host);   // returns $host unchanged if lookup fails or it is already an IP
    $remote = ($secure === 'ssl' ? 'ssl://' : 'tcp://') . $target . ':' . $port;
    $s = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$s) throw new RuntimeException("connect $remote failed: $errstr ($errno)");
    stream_set_timeout($s, 20);

    $read = function () use ($s): array {
        $text = '';
        while (($line = fgets($s, 1024)) !== false) {
            $text .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return [(int)substr($text, 0, 3), $text];
    };
    $cmd = function (string $c, array $ok) use ($s, $read): string {
        if ($c !== '') fwrite($s, $c . "\r\n");
        [$code, $text] = $read();
        if (!in_array($code, $ok, true)) {
            $shown = str_starts_with($c, 'AUTH') || preg_match('/^[A-Za-z0-9+\/=]{8,}$/', $c) ? '[auth]' : $c;
            throw new RuntimeException("SMTP '$shown' -> " . trim($text));
        }
        return $text;
    };

    $cmd('', [220]);
    $ehlo = 'EHLO ' . (gethostname() ?: 'localhost');
    $cmd($ehlo, [250]);
    if ($secure === 'tls') {
        $cmd('STARTTLS', [220]);
        if (!stream_socket_enable_crypto($s, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT)) {
            throw new RuntimeException('STARTTLS failed');
        }
        $cmd($ehlo, [250]);
    }
    $cmd('AUTH LOGIN', [334]);
    $cmd(base64_encode((string)$cfg['smtp_user']), [334]);
    $cmd(base64_encode(str_replace(' ', '', (string)$cfg['smtp_pass'])), [235]);
    $cmd('MAIL FROM:<' . $from . '>', [250]);
    $cmd('RCPT TO:<' . $to . '>', [250, 251]);
    $cmd('DATA', [354]);
    $cmd(preg_replace('/^\./m', '..', $data) . "\r\n.", [250]);
    fwrite($s, "QUIT\r\n");
    fclose($s);
}
