<?php
// CREATE: receives the Contact Us form (POST method) and saves it in the database.

require __DIR__ . '/config.php';

header('Content-Type: application/json; charset=utf-8');


header('Access-Control-Allow-Origin: *');


function reply($success, $message, $errors = [])
{
    echo json_encode(['success' => $success, 'message' => $message, 'errors' => $errors]);
    exit;
}

function field($key)
{
    return (isset($_POST[$key]) && is_string($_POST[$key])) ? trim($_POST[$key]) : '';
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    reply(false, 'This page only accepts the POST method.');
}

$name    = field('name');
$email   = field('email');
$phone   = field('phone');
$subject = field('subject');
$message = field('message');


$errors = [];

if (strlen($name) < 3 || strlen($name) > 100) {
    $errors['name'] = 'Please enter your name (3 to 100 characters).';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 150) {
    $errors['email'] = 'Please enter a valid email address, like name@example.com.';
}
if (!preg_match('/^[0-9]{10}$/', $phone)) {
    $errors['phone'] = 'Please enter a 10-digit phone number (numbers only).';
}
if (strlen($subject) < 3 || strlen($subject) > 150) {
    $errors['subject'] = 'Please enter a subject (3 to 150 characters).';
}
if (strlen($message) < 10 || strlen($message) > 2000) {
    $errors['message'] = 'Please write a message of 10 to 2000 characters.';
}

if ($errors) {
    reply(false, 'Please fix the errors shown below.', $errors);
}

try {
    $db = getDB();

    $stmt = $db->prepare(
        'INSERT INTO contact_messages (name, email, phone, subject, message)
         VALUES (:name, :email, :phone, :subject, :message)'
    );
    $stmt->execute([
        'name'    => $name,
        'email'   => $email,
        'phone'   => $phone,
        'subject' => $subject,
        'message' => $message,
    ]);

    reply(true, 'Thank you! Your message has been sent.');
} catch (PDOException $e) {
    error_log('ShopEase contact form: ' . $e->getMessage());   // details go to the server log only
    http_response_code(500);
    reply(false, 'Sorry, we could not save your message. Please try again later.');
}
