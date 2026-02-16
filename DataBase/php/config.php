<?php
/**
 * UltraVision Configuration
 * Arquivo de configuração centralizado
 */

// Database Configuration
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_NAME', getenv('DB_NAME') ?: 'ultravision_db');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') ?: '');
define('DB_PORT', getenv('DB_PORT') ?: 3306);

// API Configuration
define('API_BASE_URL', getenv('API_BASE_URL') ?: 'http://localhost/DataBase/php');
define('API_TIMEOUT', intval(getenv('API_TIMEOUT') ?: '30'));

// Security Configuration
define('JWT_SECRET', getenv('JWT_SECRET') ?: 'your-secret-key-here');
define('PASSWORD_HASH_ALGO', PASSWORD_BCRYPT);
define('PASSWORD_HASH_OPTIONS', ['cost' => 10]);

// File Upload Configuration
define('MAX_UPLOAD_SIZE', 524288000); // 500MB
define('ALLOWED_EXTENSIONS', ['mp4', 'avi', 'mov', 'mkv', 'jpg', 'jpeg', 'png', 'gif', 'webp']);
define('UPLOAD_PATH', __DIR__ . '/../../uploads/');

// Pagination
define('DEFAULT_LIMIT', 50);
define('DEFAULT_OFFSET', 0);

// Email Configuration (optional)
define('SMTP_HOST', getenv('SMTP_HOST') ?: 'smtp.gmail.com');
define('SMTP_PORT', intval(getenv('SMTP_PORT') ?: '587'));
define('SMTP_USER', getenv('SMTP_USER') ?: 'your-email@gmail.com');
define('SMTP_PASS', getenv('SMTP_PASS') ?: '');

// Subscription Plans
define('PLANS', [
    'free' => [
        'name' => 'Grátis',
        'price' => 0,
        'duration_days' => null,
        'max_uploads' => 10,
        'max_storage_gb' => 1,
        'video_quality' => '480p',
        'features' => ['Analytics básico', 'Upload limitado']
    ],
    'pro' => [
        'name' => 'Pro',
        'price' => 29.90,
        'duration_days' => 30,
        'max_uploads' => null,
        'max_storage_gb' => 50,
        'video_quality' => '1080p',
        'features' => ['Analytics avançado', 'Uploads ilimitados', 'Suporte prioritário']
    ],
    'premium' => [
        'name' => 'Premium',
        'price' => 99.90,
        'duration_days' => 30,
        'max_uploads' => null,
        'max_storage_gb' => 500,
        'video_quality' => '4K',
        'features' => ['Todos os recursos Pro', 'API Access', 'Gerenciador dedicado']
    ]
]);

// Content Categories
define('CONTENT_CATEGORIES', [
    'Tutorial',
    'Music',
    'Gaming',
    'Vlog',
    'Educational',
    'Entertainment',
    'Sports',
    'Art',
    'Comedy',
    'News',
    'Documentary',
    'Other'
]);

// Environment
define('ENVIRONMENT', getenv('ENVIRONMENT') ?: 'development');
define('DEBUG_MODE', ENVIRONMENT === 'development');

// Timezone
date_default_timezone_set(getenv('TIMEZONE') ?: 'America/Sao_Paulo');

// Error Handling
if (DEBUG_MODE) {
    error_reporting(E_ALL);
    ini_set('display_errors', '1');
} else {
    error_reporting(E_ALL);
    ini_set('display_errors', '0');
}

// CORS Configuration
define('ALLOWED_ORIGINS', explode(',', getenv('ALLOWED_ORIGINS') ?: 'http://localhost,http://localhost:3000'));

// Helper functions
if (!function_exists('getConfig')) {
    function getConfig($key, $default = null) {
        return defined($key) ? constant($key) : $default;
    }
}

if (!function_exists('isPlan')) {
    function isPlan($planName) {
        return isset(PLANS[$planName]);
    }
}

if (!function_exists('getPlan')) {
    function getPlan($planName) {
        return PLANS[$planName] ?? null;
    }
}

if (!function_exists('isValidCategory')) {
    function isValidCategory($category) {
        return in_array($category, CONTENT_CATEGORIES);
    }
}

if (!function_exists('formatBytes')) {
    function formatBytes($bytes, $precision = 2) {
        $units = array('B', 'KB', 'MB', 'GB', 'TB');
        $bytes = max($bytes, 0);
        $pow = floor(($bytes ? log($bytes) : 0) / log(1024));
        $pow = min($pow, count($units) - 1);
        $bytes /= (1 << (10 * $pow));
        return round($bytes, $precision) . ' ' . $units[$pow];
    }
}

if (!function_exists('generateTransactionId')) {
    function generateTransactionId() {
        return 'TRX' . date('YmdHis') . rand(1000, 9999);
    }
}

if (!function_exists('isValidEmail')) {
    function isValidEmail($email) {
        return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
    }
}

if (!function_exists('isIpAllowed')) {
    function isIpAllowed($ip) {
        // Implementar liberação de IP específica se necessário
        return true;
    }
}

// Load environment variables from .env file if it exists
if (file_exists(__DIR__ . '/.env')) {
    $lines = file(__DIR__ . '/.env', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos($line, '=') !== false && strpos($line, '#') !== 0) {
            list($key, $value) = explode('=', $line, 2);
            putenv(trim($key) . '=' . trim($value));
        }
    }
}
?>
